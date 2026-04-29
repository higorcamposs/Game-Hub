
/**
 * Collision Detection
 * - Dot collection: check if player is over a dot tile
 * - Ghost collision: AABB check between player and ghost circles
 */
import { Player, Ghost, GameState } from './types';
import { TILE_SIZE, MAZE_LAYOUT, pixelToTile } from './maze';

const DOT_RADIUS = TILE_SIZE * 0.15;
const PELLET_RADIUS = TILE_SIZE * 0.3;
const PLAYER_RADIUS = TILE_SIZE * 0.45;
const GHOST_RADIUS = TILE_SIZE * 0.45;

const DOT_SCORE = 10;
const PELLET_SCORE = 50;
const GHOST_EAT_SCORES = [200, 400, 800, 1600];

export function checkDotCollection(
  player: Player,
  state: GameState
): { scoreGained: number; frightened: boolean } {
  const col = pixelToTile(player.x);
  const row = pixelToTile(player.y);

  if (row < 0 || row >= state.dots.length) return { scoreGained: 0, frightened: false };
  if (col < 0 || col >= state.dots[row].length) return { scoreGained: 0, frightened: false };

  if (!state.dots[row][col]) return { scoreGained: 0, frightened: false };

  const tile = MAZE_LAYOUT[row][col];
  if (tile !== 0 && tile !== 2) return { scoreGained: 0, frightened: false };

  const cx = col * TILE_SIZE + TILE_SIZE / 2;
  const cy = row * TILE_SIZE + TILE_SIZE / 2;
  const d = Math.sqrt((player.x - cx) ** 2 + (player.y - cy) ** 2);
  const radius = tile === 2 ? PELLET_RADIUS : DOT_RADIUS;

  if (d < PLAYER_RADIUS + radius) {
    state.dots[row][col] = false;
    state.dotCount++;
    const frightened = tile === 2;
    return {
      scoreGained: tile === 2 ? PELLET_SCORE : DOT_SCORE,
      frightened,
    };
  }

  return { scoreGained: 0, frightened: false };
}

export function checkGhostCollisions(
  player: Player,
  ghosts: Ghost[],
  ghostsEatenThisCombo: number
): { killed: boolean; scoreGained: number; ghostsEatenThisCombo: number } {
  for (const ghost of ghosts) {
    if (!ghost.released) continue;
    const d = Math.sqrt((player.x - ghost.x) ** 2 + (player.y - ghost.y) ** 2);
    if (d < PLAYER_RADIUS + GHOST_RADIUS) {
      if (ghost.mode === 'frightened') {
        ghost.mode = 'eaten';
        const score = GHOST_EAT_SCORES[Math.min(ghostsEatenThisCombo, 3)];
        return {
          killed: false,
          scoreGained: score,
          ghostsEatenThisCombo: ghostsEatenThisCombo + 1,
        };
      } else if (ghost.mode !== 'eaten') {
        return {
          killed: true,
          scoreGained: 0,
          ghostsEatenThisCombo,
        };
      }
    }
  }
  return { killed: false, scoreGained: 0, ghostsEatenThisCombo };
}
