import { useRef, Component, type ReactNode } from 'react';
import { Scene } from './components/Scene';
import { HUD } from './components/HUD';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { PauseScreen } from './components/PauseScreen';
import { MobileControls } from './components/Controls';
import { useGameLogic } from './game/useGameLogic';
import type { Direction } from './game/constants';

const OPPOSITE_DIRS: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950">
          <div className="text-center px-6 max-w-sm">
            <div className="text-4xl mb-4">⚠️</div>
            <div className="text-white font-bold text-xl mb-2">Something went wrong</div>
            <div className="text-gray-400 text-sm mb-4">
              {(this.state.error as Error).message}
            </div>
            <button
              onClick={() => this.setState({ error: null })}
              className="px-6 py-2 rounded-xl font-bold"
              style={{ background: '#00ff88', color: '#050d1a' }}
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function Game() {
  const {
    gameState,
    snake,
    food,
    score,
    highScore,
    speed,
    level,
    startGame,
    pauseGame,
    direction,
  } = useGameLogic();

  const directionRef = useRef<Direction>(direction);
  directionRef.current = direction;

  const handleMobileDirection = (dir: Direction) => {
    if (OPPOSITE_DIRS[dir] === directionRef.current) return;
    const event = new KeyboardEvent('keydown', {
      code: dir === 'UP' ? 'ArrowUp' : dir === 'DOWN' ? 'ArrowDown' : dir === 'LEFT' ? 'ArrowLeft' : 'ArrowRight',
      bubbles: true,
    });
    window.dispatchEvent(event);
  };

  const isNewHighScore = gameState === 'gameover' && score > 0 && score >= highScore;

  return (
    <div className="relative w-full h-full" style={{ background: '#050d1a' }}>
      <Scene
        snake={snake}
        food={food}
        isPlaying={gameState === 'playing' || gameState === 'paused'}
      />

      {(gameState === 'playing' || gameState === 'paused') && (
        <HUD score={score} highScore={highScore} level={level} speed={speed} />
      )}

      {gameState === 'idle' && (
        <StartScreen onStart={startGame} highScore={highScore} />
      )}

      {gameState === 'paused' && (
        <PauseScreen onResume={pauseGame} />
      )}

      {gameState === 'gameover' && (
        <GameOverScreen
          score={score}
          highScore={highScore}
          onRestart={startGame}
          isNewHighScore={isNewHighScore}
        />
      )}

      {gameState === 'playing' && (
        <MobileControls onDirectionChange={handleMobileDirection} />
      )}

      {gameState === 'playing' && (
        <button
          onClick={pauseGame}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-black/60 border border-white/20 rounded-xl px-4 py-1.5 text-white/60 text-xs font-medium hover:text-white/90 transition-colors backdrop-blur-sm"
        >
          Pause (Space)
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Game />
    </ErrorBoundary>
  );
}
