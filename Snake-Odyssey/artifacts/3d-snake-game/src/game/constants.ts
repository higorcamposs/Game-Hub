export const GRID_SIZE = 20;
export const CELL_SIZE = 1;
export const INITIAL_SPEED = 200;
export const SPEED_INCREMENT = 5;
export const MIN_SPEED = 80;
export const SCORE_PER_FOOD = 10;
export const FOOD_BONUS_MULTIPLIER = 2;

export const DIRECTIONS = {
  UP: { x: 0, z: -1 },
  DOWN: { x: 0, z: 1 },
  LEFT: { x: -1, z: 0 },
  RIGHT: { x: 1, z: 0 },
} as const;

export type Direction = keyof typeof DIRECTIONS;

export const OPPOSITE_DIRECTIONS: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

export type GameState = 'idle' | 'playing' | 'paused' | 'gameover';

export interface Position {
  x: number;
  z: number;
}
