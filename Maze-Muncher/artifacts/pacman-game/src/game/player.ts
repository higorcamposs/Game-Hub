
/**
 * Player (Pac-Man) logic
 * Handles position, movement, direction buffering, and mouth animation.
 */
import { Direction, Player } from './types';
import { TILE_SIZE, isWall, pixelToTile } from './maze';

const SPEED = 1.5;

export function createPlayer(): Player {
  // Row 27 col 13 is the open bottom-center corridor — verified open in the maze
  return {
    x: 13 * TILE_SIZE + TILE_SIZE / 2,
    y: 27 * TILE_SIZE + TILE_SIZE / 2,
    direction: 'left',
    nextDirection: 'left',
    speed: SPEED,
    mouthAngle: 0.25,
    mouthDir: 1,
  };
}

function directionDelta(dir: Direction): { dx: number; dy: number } {
  switch (dir) {
    case 'up':    return { dx: 0, dy: -1 };
    case 'down':  return { dx: 0, dy:  1 };
    case 'left':  return { dx: -1, dy: 0 };
    case 'right': return { dx:  1, dy: 0 };
    default:      return { dx: 0, dy: 0 };
  }
}

/**
 * Check if movement in a direction is valid from current pixel position.
 * We test the corners of the player bounding circle (approx as square).
 */
function canMove(px: number, py: number, dir: Direction): boolean {
  const { dx, dy } = directionDelta(dir);
  const margin = TILE_SIZE * 0.45;
  const nextX = px + dx * SPEED;
  const nextY = py + dy * SPEED;

  if (dir === 'left' || dir === 'right') {
    const top = pixelToTile(nextY - margin * 0.8);
    const bot = pixelToTile(nextY + margin * 0.8);
    const side = dir === 'left'
      ? pixelToTile(nextX - margin)
      : pixelToTile(nextX + margin);
    return !isWall(side, top) && !isWall(side, bot);
  } else {
    const left = pixelToTile(nextX - margin * 0.8);
    const right = pixelToTile(nextX + margin * 0.8);
    const side = dir === 'up'
      ? pixelToTile(nextY - margin)
      : pixelToTile(nextY + margin);
    return !isWall(left, side) && !isWall(right, side);
  }
}

/**
 * Snap player to the CENTER of the nearest tile on the perpendicular axis.
 * This allows clean 90-degree turns at intersections.
 * player.x/y represent the center of the Pac-Man sprite.
 */
function snapToAxis(player: Player, dir: Direction): void {
  const { dx, dy } = directionDelta(dir);
  if (dx !== 0) {
    // Moving horizontally — snap Y to nearest tile center
    const tileRow = Math.round((player.y - TILE_SIZE / 2) / TILE_SIZE);
    const centerY = tileRow * TILE_SIZE + TILE_SIZE / 2;
    player.y += (centerY - player.y) * 0.35;
  }
  if (dy !== 0) {
    // Moving vertically — snap X to nearest tile center
    const tileCol = Math.round((player.x - TILE_SIZE / 2) / TILE_SIZE);
    const centerX = tileCol * TILE_SIZE + TILE_SIZE / 2;
    player.x += (centerX - player.x) * 0.35;
  }
}

export function updatePlayer(player: Player): void {
  const COLS = 28;

  const tryNext = canMove(player.x, player.y, player.nextDirection);
  if (tryNext) {
    player.direction = player.nextDirection;
  }

  if (canMove(player.x, player.y, player.direction)) {
    snapToAxis(player, player.direction);
    const { dx, dy } = directionDelta(player.direction);
    player.x += dx * player.speed;
    player.y += dy * player.speed;
  }

  player.x = ((player.x % (COLS * TILE_SIZE)) + COLS * TILE_SIZE) % (COLS * TILE_SIZE);

  player.mouthAngle += 0.06 * player.mouthDir;
  if (player.mouthAngle >= 0.35) player.mouthDir = -1;
  if (player.mouthAngle <= 0.02) player.mouthDir = 1;
}

export function setNextDirection(player: Player, dir: Direction): void {
  player.nextDirection = dir;
}
