
export type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

export interface Vec2 {
  x: number;
  y: number;
}

export interface Player {
  x: number;
  y: number;
  direction: Direction;
  nextDirection: Direction;
  speed: number;
  mouthAngle: number;
  mouthDir: 1 | -1;
}

export type GhostMode = 'chase' | 'scatter' | 'frightened' | 'eaten';
export type GhostName = 'blinky' | 'pinky' | 'inky' | 'clyde';

export interface Ghost {
  name: GhostName;
  x: number;
  y: number;
  direction: Direction;
  mode: GhostMode;
  color: string;
  frightenedTimer: number;
  releaseTimer: number;
  released: boolean;
  scatterTarget: Vec2;
  flashTimer: number;
}

export type GamePhase = 'start' | 'playing' | 'dying' | 'gameover' | 'won';

export interface GameState {
  phase: GamePhase;
  score: number;
  lives: number;
  level: number;
  dots: boolean[][];
  frightenedMode: boolean;
  frightenedTimer: number;
  modeTimer: number;
  modePhase: number;
  dotCount: number;
  totalDots: number;
}
