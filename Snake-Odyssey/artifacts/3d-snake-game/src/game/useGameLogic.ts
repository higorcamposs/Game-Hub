import { useState, useEffect, useCallback, useRef } from 'react';
import {
  GRID_SIZE,
  INITIAL_SPEED,
  SPEED_INCREMENT,
  MIN_SPEED,
  SCORE_PER_FOOD,
  DIRECTIONS,
  OPPOSITE_DIRECTIONS,
  type Direction,
  type GameState,
  type Position,
} from './constants';

function randomPosition(snake: Position[]): Position {
  let pos: Position;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      z: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((s) => s.x === pos.x && s.z === pos.z));
  return pos;
}

function positionsEqual(a: Position, b: Position) {
  return a.x === b.x && a.z === b.z;
}

function isOutOfBounds(pos: Position) {
  return pos.x < 0 || pos.x >= GRID_SIZE || pos.z < 0 || pos.z >= GRID_SIZE;
}

const INITIAL_SNAKE: Position[] = [
  { x: 10, z: 10 },
  { x: 10, z: 11 },
  { x: 10, z: 12 },
];

export function useGameLogic() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 5, z: 5 });
  const [direction, setDirection] = useState<Direction>('UP');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return parseInt(localStorage.getItem('snakeHighScore') || '0', 10);
    } catch {
      return 0;
    }
  });
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [level, setLevel] = useState(1);

  const directionRef = useRef<Direction>('UP');
  const nextDirectionRef = useRef<Direction>('UP');
  const gameStateRef = useRef<GameState>('idle');
  const snakeRef = useRef<Position[]>(INITIAL_SNAKE);
  const foodRef = useRef<Position>({ x: 5, z: 5 });
  const scoreRef = useRef(0);
  const speedRef = useRef(INITIAL_SPEED);

  useEffect(() => { directionRef.current = direction; }, [direction]);
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { snakeRef.current = snake; }, [snake]);
  useEffect(() => { foodRef.current = food; }, [food]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const keyMap: Record<string, Direction> = {
      ArrowUp: 'UP',
      KeyW: 'UP',
      ArrowDown: 'DOWN',
      KeyS: 'DOWN',
      ArrowLeft: 'LEFT',
      KeyA: 'LEFT',
      ArrowRight: 'RIGHT',
      KeyD: 'RIGHT',
    };

    const newDir = keyMap[e.code];
    if (newDir && gameStateRef.current === 'playing') {
      if (OPPOSITE_DIRECTIONS[newDir] !== directionRef.current) {
        nextDirectionRef.current = newDir;
      }
      e.preventDefault();
    }

    if (e.code === 'Space') {
      e.preventDefault();
      if (gameStateRef.current === 'playing') {
        setGameState('paused');
      } else if (gameStateRef.current === 'paused') {
        setGameState('playing');
      } else if (gameStateRef.current === 'gameover' || gameStateRef.current === 'idle') {
        startGame();
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const startGame = useCallback(() => {
    const initSnake = [
      { x: 10, z: 10 },
      { x: 10, z: 11 },
      { x: 10, z: 12 },
    ];
    const initFood = randomPosition(initSnake);

    setSnake(initSnake);
    snakeRef.current = initSnake;
    setFood(initFood);
    foodRef.current = initFood;
    setDirection('UP');
    directionRef.current = 'UP';
    nextDirectionRef.current = 'UP';
    setScore(0);
    scoreRef.current = 0;
    setSpeed(INITIAL_SPEED);
    speedRef.current = INITIAL_SPEED;
    setLevel(1);
    setGameState('playing');
    gameStateRef.current = 'playing';
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const tick = () => {
      const currentDir = nextDirectionRef.current;
      const currentSnake = snakeRef.current;
      const currentFood = foodRef.current;

      directionRef.current = currentDir;
      setDirection(currentDir);

      const head = currentSnake[0];
      const delta = DIRECTIONS[currentDir];
      const newHead: Position = {
        x: head.x + delta.x,
        z: head.z + delta.z,
      };

      if (isOutOfBounds(newHead) || currentSnake.some((s) => positionsEqual(s, newHead))) {
        const finalScore = scoreRef.current;
        setGameState('gameover');
        gameStateRef.current = 'gameover';
        if (finalScore > highScore) {
          setHighScore(finalScore);
          try {
            localStorage.setItem('snakeHighScore', String(finalScore));
          } catch {}
        }
        return;
      }

      const ateFood = positionsEqual(newHead, currentFood);
      let newSnake: Position[];
      if (ateFood) {
        newSnake = [newHead, ...currentSnake];
      } else {
        newSnake = [newHead, ...currentSnake.slice(0, -1)];
      }

      snakeRef.current = newSnake;
      setSnake([...newSnake]);

      if (ateFood) {
        const newFood = randomPosition(newSnake);
        foodRef.current = newFood;
        setFood(newFood);

        const newScore = scoreRef.current + SCORE_PER_FOOD;
        scoreRef.current = newScore;
        setScore(newScore);

        const newLevel = Math.floor(newScore / 50) + 1;
        setLevel(newLevel);

        const newSpeed = Math.max(MIN_SPEED, INITIAL_SPEED - (newLevel - 1) * SPEED_INCREMENT * 4);
        speedRef.current = newSpeed;
        setSpeed(newSpeed);
      }
    };

    const interval = setInterval(tick, speedRef.current);
    return () => clearInterval(interval);
  }, [gameState, highScore]);

  const pauseGame = useCallback(() => {
    setGameState((s) => s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s);
  }, []);

  return {
    gameState,
    snake,
    food,
    direction,
    score,
    highScore,
    speed,
    level,
    startGame,
    pauseGame,
  };
}
