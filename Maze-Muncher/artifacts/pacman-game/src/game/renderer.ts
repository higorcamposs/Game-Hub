
/**
 * Canvas Renderer
 * Draws the maze, dots, pellets, player (Pac-Man), and ghosts.
 * All drawing uses raw Canvas 2D API — no external libraries.
 */
import { Player, Ghost, GameState } from './types';
import { MAZE_LAYOUT, TILE_SIZE, ROWS, COLS } from './maze';

const WALL_COLOR = '#1a1aff';
const DOT_COLOR = '#ffb8ae';
const PELLET_COLOR = '#ffb8ae';
const BG_COLOR = '#000000';
const FRIGHTENED_COLOR = '#0000FF';
const FRIGHTENED_FLASH = '#FFFFFF';

function dirToAngle(dir: string): number {
  switch (dir) {
    case 'right': return 0;
    case 'down':  return Math.PI / 2;
    case 'left':  return Math.PI;
    case 'up':    return -Math.PI / 2;
    default:      return 0;
  }
}

export function renderGame(
  ctx: CanvasRenderingContext2D,
  player: Player,
  ghosts: Ghost[],
  state: GameState
): void {
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, COLS * TILE_SIZE, ROWS * TILE_SIZE);

  renderMaze(ctx, state);
  renderPlayer(ctx, player);
  for (const ghost of ghosts) {
    if (ghost.released) renderGhost(ctx, ghost);
  }
}

function renderMaze(ctx: CanvasRenderingContext2D, state: GameState): void {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tile = MAZE_LAYOUT[row][col];
      const x = col * TILE_SIZE;
      const y = row * TILE_SIZE;

      if (tile === 1) {
        ctx.fillStyle = WALL_COLOR;
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        ctx.strokeStyle = '#4444ff';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
      } else if (tile === 4) {
        ctx.fillStyle = '#ffb8ff';
        ctx.fillRect(x, y + TILE_SIZE / 2 - 1, TILE_SIZE, 2);
      }

      if (tile === 0 && state.dots[row]?.[col]) {
        const cx = x + TILE_SIZE / 2;
        const cy = y + TILE_SIZE / 2;
        ctx.fillStyle = DOT_COLOR;
        ctx.beginPath();
        ctx.arc(cx, cy, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (tile === 2 && state.dots[row]?.[col]) {
        const cx = x + TILE_SIZE / 2;
        const cy = y + TILE_SIZE / 2;
        ctx.fillStyle = PELLET_COLOR;
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

function renderPlayer(ctx: CanvasRenderingContext2D, player: Player): void {
  const r = TILE_SIZE * 0.45;
  const angle = dirToAngle(player.direction);
  const mouthOpen = player.mouthAngle * Math.PI;

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(angle);

  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, mouthOpen, Math.PI * 2 - mouthOpen);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function renderGhost(ctx: CanvasRenderingContext2D, ghost: Ghost): void {
  const r = TILE_SIZE * 0.45;
  const x = ghost.x;
  const y = ghost.y;

  let color: string;
  if (ghost.mode === 'frightened') {
    const flash = Math.sin(ghost.flashTimer * 3) > 0;
    color = flash && ghost.frightenedTimer < 120 ? FRIGHTENED_FLASH : FRIGHTENED_COLOR;
  } else if (ghost.mode === 'eaten') {
    renderGhostEyes(ctx, x, y, r, '#FFFFFF');
    return;
  } else {
    color = ghost.color;
  }

  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.arc(0, -r * 0.1, r, Math.PI, 0);

  const waveCount = 3;
  const waveWidth = (r * 2) / (waveCount * 2);
  ctx.lineTo(r, r * 0.9);
  for (let i = 0; i < waveCount * 2; i++) {
    const wx = r - i * waveWidth - waveWidth / 2;
    const wy = i % 2 === 0 ? r * 0.5 : r * 0.9;
    ctx.lineTo(wx, wy);
  }
  ctx.lineTo(-r, r * 0.9);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  if (ghost.mode !== 'frightened') {
    renderGhostEyes(ctx, x, y, r, '#FFFFFF');
  } else {
    renderFrightenedFace(ctx, x, y, r);
  }
}

function renderGhostEyes(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
): void {
  const eyeOffsetX = r * 0.3;
  const eyeOffsetY = r * 0.1;
  const eyeR = r * 0.25;
  const pupilR = r * 0.12;

  for (const sign of [-1, 1]) {
    const ex = x + sign * eyeOffsetX;
    const ey = y - eyeOffsetY;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(ex, ey, eyeR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0000FF';
    ctx.beginPath();
    ctx.arc(ex + sign * pupilR * 0.3, ey, pupilR, 0, Math.PI * 2);
    ctx.fill();
  }
}

function renderFrightenedFace(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number
): void {
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `${Math.floor(r * 0.8)}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ö', x, y - r * 0.1);
}

export function renderHUD(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  canvasWidth: number
): void {
  const hudY = ROWS * TILE_SIZE + 4;
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, ROWS * TILE_SIZE, canvasWidth, 40);

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`SCORE: ${state.score}`, 8, hudY + 12);

  ctx.fillText(`LEVEL: ${state.level}`, 8, hudY + 28);

  for (let i = 0; i < state.lives; i++) {
    const lx = canvasWidth - 24 - i * 22;
    const ly = hudY + 14;
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.arc(lx, ly, 8, 0.3, Math.PI * 2 - 0.3);
    ctx.closePath();
    ctx.fill();
  }
}

export function renderOverlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  canvasWidth: number,
  canvasHeight: number
): void {
  if (state.phase === 'playing' || state.phase === 'dying') return;

  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const cx = canvasWidth / 2;
  const cy = canvasHeight / 2;

  if (state.phase === 'start') {
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('PAC-MAN', cx, cy - 40);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '16px monospace';
    ctx.fillText('Arrow keys or WASD to move', cx, cy);
    ctx.fillStyle = '#AAAAAA';
    ctx.font = '14px monospace';
    ctx.fillText('Press ENTER or SPACE to start', cx, cy + 28);
  } else if (state.phase === 'gameover') {
    ctx.fillStyle = '#FF0000';
    ctx.font = 'bold 32px monospace';
    ctx.fillText('GAME OVER', cx, cy - 40);
    ctx.fillStyle = '#FFD700';
    ctx.font = '20px monospace';
    ctx.fillText(`Score: ${state.score}`, cx, cy);
    ctx.fillStyle = '#AAAAAA';
    ctx.font = '14px monospace';
    ctx.fillText('Press ENTER to play again', cx, cy + 32);
  } else if (state.phase === 'won') {
    ctx.fillStyle = '#00FF88';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('YOU WIN!', cx, cy - 40);
    ctx.fillStyle = '#FFD700';
    ctx.font = '20px monospace';
    ctx.fillText(`Score: ${state.score}`, cx, cy);
    ctx.fillStyle = '#AAAAAA';
    ctx.font = '14px monospace';
    ctx.fillText('Press ENTER to play again', cx, cy + 32);
  }
}
