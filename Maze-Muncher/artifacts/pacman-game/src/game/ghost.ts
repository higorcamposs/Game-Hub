
/**
 * Ghost AI
 *
 * Each ghost has distinct behavior:
 * - Blinky (red):   Direct chaser — targets Pac-Man's current tile
 * - Pinky (pink):   Ambusher — targets 4 tiles ahead of Pac-Man
 * - Inky (cyan):    Flanker — targets using Blinky's position + offset
 * - Clyde (orange): Coward — chases if far, scatters if close
 *
 * Mode cycling: scatter → chase → scatter → chase (classic timing)
 * Frightened mode: ghosts wander randomly, player can eat them
 */
import { Direction, Ghost, GhostMode, GhostName, Player, Vec2 } from './types';
import { TILE_SIZE, ROWS, COLS, isWall, isGhostDoor, pixelToTile, tileCenter } from './maze';

const GHOST_SPEED = 1.2;
const FRIGHTENED_SPEED = 0.7;
const EATEN_SPEED = 2.5;

const MODE_DURATIONS = [7, 20, 7, 20, 5, 20, 5, 9999];

function dirDelta(dir: Direction): { dx: number; dy: number } {
  switch (dir) {
    case 'up':    return { dx: 0, dy: -1 };
    case 'down':  return { dx: 0, dy:  1 };
    case 'left':  return { dx: -1, dy: 0 };
    case 'right': return { dx:  1, dy: 0 };
    default:      return { dx: 0, dy: 0 };
  }
}

const OPPOSITE: Record<Direction, Direction> = {
  up: 'down', down: 'up', left: 'right', right: 'left', none: 'none',
};

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

export function createGhosts(): Ghost[] {
  return [
    {
      name: 'blinky',
      x: tileCenter(13), y: tileCenter(11),
      direction: 'left',
      mode: 'scatter',
      color: '#FF0000',
      frightenedTimer: 0,
      releaseTimer: 0,
      released: true,
      scatterTarget: { x: 25, y: 0 },
      flashTimer: 0,
    },
    {
      name: 'pinky',
      x: tileCenter(13), y: tileCenter(14),
      direction: 'left',
      mode: 'scatter',
      color: '#FFB8FF',
      frightenedTimer: 0,
      releaseTimer: 300,
      released: false,
      scatterTarget: { x: 2, y: 0 },
      flashTimer: 0,
    },
    {
      name: 'inky',
      x: tileCenter(11), y: tileCenter(14),
      direction: 'up',
      mode: 'scatter',
      color: '#00FFFF',
      frightenedTimer: 0,
      releaseTimer: 600,
      released: false,
      scatterTarget: { x: 27, y: 30 },
      flashTimer: 0,
    },
    {
      name: 'clyde',
      x: tileCenter(15), y: tileCenter(14),
      direction: 'up',
      mode: 'scatter',
      color: '#FFB852',
      frightenedTimer: 0,
      releaseTimer: 900,
      released: false,
      scatterTarget: { x: 0, y: 30 },
      flashTimer: 0,
    },
  ];
}

function dist(ax: number, ay: number, bx: number, by: number): number {
  return Math.sqrt((ax - bx) ** 2 + (ay - by) ** 2);
}

function getChaseTarget(ghost: Ghost, player: Player, ghosts: Ghost[]): Vec2 {
  const px = pixelToTile(player.x);
  const py = pixelToTile(player.y);

  switch (ghost.name) {
    case 'blinky':
      return { x: px, y: py };

    case 'pinky': {
      const { dx, dy } = dirDelta(player.direction);
      return { x: px + dx * 4, y: py + dy * 4 };
    }

    case 'inky': {
      const { dx, dy } = dirDelta(player.direction);
      const pivot = { x: px + dx * 2, y: py + dy * 2 };
      const blinky = ghosts.find(g => g.name === 'blinky')!;
      const bx = pixelToTile(blinky.x);
      const by = pixelToTile(blinky.y);
      return { x: pivot.x * 2 - bx, y: pivot.y * 2 - by };
    }

    case 'clyde': {
      const gx = pixelToTile(ghost.x);
      const gy = pixelToTile(ghost.y);
      if (dist(gx, gy, px, py) > 8) {
        return { x: px, y: py };
      }
      return ghost.scatterTarget;
    }
  }
}

function chooseDirection(ghost: Ghost, target: Vec2, ghosts: Ghost[]): Direction {
  const col = pixelToTile(ghost.x);
  const row = pixelToTile(ghost.y);

  let bestDir: Direction = ghost.direction;
  let bestDist = Infinity;

  for (const dir of DIRECTIONS) {
    if (dir === OPPOSITE[ghost.direction]) continue;

    const { dx, dy } = dirDelta(dir);
    const nc = col + dx;
    const nr = row + dy;

    if (isWall(nc, nr)) continue;
    if (isGhostDoor(nc, nr) && ghost.mode !== 'eaten') continue;

    const d = dist(nc, nr, target.x, target.y);
    if (d < bestDist) {
      bestDist = d;
      bestDir = dir;
    }
  }

  return bestDir;
}

function randomDirection(ghost: Ghost): Direction {
  const col = pixelToTile(ghost.x);
  const row = pixelToTile(ghost.y);

  const available: Direction[] = [];
  for (const dir of DIRECTIONS) {
    if (dir === OPPOSITE[ghost.direction]) continue;
    const { dx, dy } = dirDelta(dir);
    const nc = col + dx;
    const nr = row + dy;
    if (!isWall(nc, nr) && !isGhostDoor(nc, nr)) available.push(dir);
  }

  if (available.length === 0) return OPPOSITE[ghost.direction];
  return available[Math.floor(Math.random() * available.length)];
}

function isOnGridCenter(px: number): boolean {
  const mod = px % TILE_SIZE;
  return Math.abs(mod - TILE_SIZE / 2) < 1.5;
}

export function updateGhost(
  ghost: Ghost,
  player: Player,
  ghosts: Ghost[],
  modePhase: number,
  frightened: boolean
): void {
  if (!ghost.released) {
    ghost.releaseTimer--;
    if (ghost.releaseTimer <= 0) {
      ghost.released = true;
      ghost.x = tileCenter(13);
      ghost.y = tileCenter(11);
      ghost.direction = 'left';
    } else {
      ghost.y += Math.sin(ghost.releaseTimer * 0.1) * 0.5;
      return;
    }
  }

  if (frightened && ghost.mode !== 'eaten') {
    ghost.mode = 'frightened';
  } else if (ghost.mode !== 'frightened' && ghost.mode !== 'eaten') {
    const phase = modePhase % MODE_DURATIONS.length;
    ghost.mode = phase % 2 === 0 ? 'scatter' : 'chase';
  }

  const speed = ghost.mode === 'frightened' ? FRIGHTENED_SPEED
    : ghost.mode === 'eaten' ? EATEN_SPEED
    : GHOST_SPEED;

  const atCenterX = isOnGridCenter(ghost.x);
  const atCenterY = isOnGridCenter(ghost.y);
  const atIntersection = atCenterX && atCenterY;

  if (atIntersection) {
    let target: Vec2;

    if (ghost.mode === 'frightened') {
      ghost.direction = randomDirection(ghost);
      target = { x: 0, y: 0 };
    } else if (ghost.mode === 'scatter') {
      target = ghost.scatterTarget;
      ghost.direction = chooseDirection(ghost, target, ghosts);
    } else if (ghost.mode === 'chase') {
      target = getChaseTarget(ghost, player, ghosts);
      ghost.direction = chooseDirection(ghost, target, ghosts);
    } else {
      target = { x: 13, y: 11 };
      ghost.direction = chooseDirection(ghost, target, ghosts);
      if (pixelToTile(ghost.x) === 13 && pixelToTile(ghost.y) === 11) {
        ghost.mode = 'scatter';
      }
    }
  }

  const { dx, dy } = dirDelta(ghost.direction);
  ghost.x += dx * speed;
  ghost.y += dy * speed;

  ghost.x = ((ghost.x % (COLS * TILE_SIZE)) + COLS * TILE_SIZE) % (COLS * TILE_SIZE);

  if (ghost.mode === 'frightened') {
    ghost.flashTimer += 0.15;
  } else {
    ghost.flashTimer = 0;
  }
}
