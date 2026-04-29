
/**
 * Game Engine
 * Coordinates all subsystems: state, player, ghosts, collisions, mode cycling.
 * Uses a requestAnimationFrame loop via the useGame hook.
 */
import { GameState, Ghost, Player } from './types';
import { MAZE_LAYOUT, ROWS, COLS, countDots } from './maze';
import { createPlayer, updatePlayer } from './player';
import { createGhosts, updateGhost } from './ghost';
import { checkDotCollection, checkGhostCollisions } from './collision';

const FRIGHTENED_DURATION = 420;
const DYING_DURATION = 90;
const MODE_DURATIONS_FRAMES = [7 * 60, 20 * 60, 7 * 60, 20 * 60, 5 * 60, 20 * 60, 5 * 60, 9999 * 60];

export interface EngineState {
  player: Player;
  ghosts: Ghost[];
  gameState: GameState;
  dyingTimer: number;
  ghostsEatenThisCombo: number;
}

export function createInitialDots(): boolean[][] {
  return MAZE_LAYOUT.map(row =>
    row.map(tile => tile === 0 || tile === 2)
  );
}

export function createEngine(): EngineState {
  const dots = createInitialDots();
  const totalDots = countDots();

  return {
    player: createPlayer(),
    ghosts: createGhosts(),
    dyingTimer: 0,
    ghostsEatenThisCombo: 0,
    gameState: {
      phase: 'start',
      score: 0,
      lives: 3,
      level: 1,
      dots,
      frightenedMode: false,
      frightenedTimer: 0,
      modeTimer: 0,
      modePhase: 0,
      dotCount: 0,
      totalDots,
    },
  };
}

export function resetRound(engine: EngineState): void {
  engine.player = createPlayer();
  engine.ghosts = createGhosts();
  engine.dyingTimer = 0;
  engine.ghostsEatenThisCombo = 0;
  engine.gameState.frightenedMode = false;
  engine.gameState.frightenedTimer = 0;
  engine.gameState.modeTimer = 0;
  engine.gameState.modePhase = 0;
}

export function startNewGame(engine: EngineState): void {
  const dots = createInitialDots();
  const totalDots = countDots();
  engine.player = createPlayer();
  engine.ghosts = createGhosts();
  engine.dyingTimer = 0;
  engine.ghostsEatenThisCombo = 0;
  engine.gameState = {
    phase: 'playing',
    score: 0,
    lives: 3,
    level: 1,
    dots,
    frightenedMode: false,
    frightenedTimer: 0,
    modeTimer: 0,
    modePhase: 0,
    dotCount: 0,
    totalDots,
  };
}

export function tickEngine(engine: EngineState): void {
  const { gameState, ghosts, player } = engine;

  if (gameState.phase !== 'playing') {
    if (gameState.phase === 'dying') {
      engine.dyingTimer--;
      if (engine.dyingTimer <= 0) {
        gameState.lives--;
        if (gameState.lives <= 0) {
          gameState.phase = 'gameover';
        } else {
          gameState.phase = 'playing';
          resetRound(engine);
        }
      }
    }
    return;
  }

  gameState.modeTimer++;
  if (gameState.modeTimer >= MODE_DURATIONS_FRAMES[gameState.modePhase % MODE_DURATIONS_FRAMES.length]) {
    gameState.modeTimer = 0;
    gameState.modePhase++;
  }

  if (gameState.frightenedMode) {
    gameState.frightenedTimer--;
    if (gameState.frightenedTimer <= 0) {
      gameState.frightenedMode = false;
      engine.ghostsEatenThisCombo = 0;
      for (const g of ghosts) {
        if (g.mode === 'frightened') {
          g.mode = 'scatter';
          g.flashTimer = 0;
        }
      }
    }
    for (const g of ghosts) {
      if (g.mode === 'frightened') {
        g.frightenedTimer = gameState.frightenedTimer;
      }
    }
  }

  updatePlayer(player);

  for (const ghost of ghosts) {
    updateGhost(ghost, player, ghosts, gameState.modePhase, gameState.frightenedMode);
  }

  const dotResult = checkDotCollection(player, gameState);
  if (dotResult.scoreGained > 0) {
    gameState.score += dotResult.scoreGained;
    if (dotResult.frightened) {
      gameState.frightenedMode = true;
      gameState.frightenedTimer = FRIGHTENED_DURATION;
      engine.ghostsEatenThisCombo = 0;
      for (const g of ghosts) {
        if (g.mode !== 'eaten') g.mode = 'frightened';
      }
    }
  }

  if (gameState.dotCount >= gameState.totalDots) {
    gameState.phase = 'won';
    return;
  }

  const ghostResult = checkGhostCollisions(player, ghosts, engine.ghostsEatenThisCombo);
  if (ghostResult.scoreGained > 0) {
    gameState.score += ghostResult.scoreGained;
    engine.ghostsEatenThisCombo = ghostResult.ghostsEatenThisCombo;
  }
  if (ghostResult.killed) {
    gameState.phase = 'dying';
    engine.dyingTimer = DYING_DURATION;
  }
}
