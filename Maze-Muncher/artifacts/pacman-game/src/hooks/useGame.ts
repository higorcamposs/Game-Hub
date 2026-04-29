
/**
 * useGame hook
 * Manages the game loop, input handling, and engine lifecycle.
 * Listens for keyboard events on both window and the canvas element
 * to ensure controls work regardless of focus state.
 */
import { useEffect, useRef, useCallback } from 'react';
import { Direction } from '../game/types';
import { setNextDirection } from '../game/player';
import { createEngine, startNewGame, tickEngine } from '../game/engine';
import { renderGame, renderHUD, renderOverlay } from '../game/renderer';
import { TILE_SIZE, ROWS, COLS } from '../game/maze';

const CANVAS_WIDTH = COLS * TILE_SIZE;
const CANVAS_HEIGHT = ROWS * TILE_SIZE + 40;

export function useGame(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const engineRef = useRef(createEngine());
  const rafRef = useRef<number>(0);

  const handleKey = useCallback((e: KeyboardEvent) => {
    const engine = engineRef.current;
    const { phase } = engine.gameState;

    let dir: Direction | null = null;
    switch (e.key) {
      case 'ArrowUp':    case 'w': case 'W': dir = 'up';    break;
      case 'ArrowDown':  case 's': case 'S': dir = 'down';  break;
      case 'ArrowLeft':  case 'a': case 'A': dir = 'left';  break;
      case 'ArrowRight': case 'd': case 'D': dir = 'right'; break;
      case 'Enter':
      case ' ':
        if (phase === 'start' || phase === 'gameover' || phase === 'won') {
          startNewGame(engine);
        }
        e.preventDefault();
        return;
    }

    if (dir) {
      e.preventDefault();
      if (phase === 'start' || phase === 'gameover' || phase === 'won') {
        startNewGame(engine);
      }
      setNextDirection(engine.player, dir);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    document.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('keydown', handleKey);
    };
  }, [handleKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // Also listen on canvas itself
    canvas.addEventListener('keydown', handleKey);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTime = 0;
    const TARGET_FPS = 60;
    const FRAME_TIME = 1000 / TARGET_FPS;

    function loop(timestamp: number) {
      const delta = timestamp - lastTime;
      if (delta >= FRAME_TIME - 1) {
        lastTime = timestamp;
        const engine = engineRef.current;
        tickEngine(engine);
        renderGame(ctx!, engine.player, engine.ghosts, engine.gameState);
        renderHUD(ctx!, engine.gameState, CANVAS_WIDTH);
        renderOverlay(ctx!, engine.gameState, CANVAS_WIDTH, CANVAS_HEIGHT);
      }
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener('keydown', handleKey);
    };
  }, [canvasRef, handleKey]);

  return { width: CANVAS_WIDTH, height: CANVAS_HEIGHT };
}
