import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const nextDirectionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || !isStarted) return;

    setSnake(prevSnake => {
      const newHead = {
        x: prevSnake[0].x + nextDirectionRef.current.x,
        y: prevSnake[0].y + nextDirectionRef.current.y,
      };

      // Wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      setDirection(nextDirectionRef.current);
      return newSnake;
    });
  }, [food, gameOver, isStarted, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const tick = (time: number) => {
      const speed = Math.max(150 - Math.floor(score / 50) * 10, 60);
      if (time - lastUpdateRef.current > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(tick);
    };

    gameLoopRef.current = requestAnimationFrame(tick);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  return (
    <div className="relative flex flex-col items-center gap-6">
      <div className="flex items-center justify-between w-full px-4 mb-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
          <span className="text-2xl font-bold tracking-tighter text-yellow-400 font-mono">
            SCORE: {score.toString().padStart(4, '0')}
          </span>
        </div>
        {!isStarted && !gameOver && (
           <span className="text-sm font-mono text-cyan-400 animate-pulse">PRESS PLAY TO START</span>
        )}
      </div>

      <div 
        className="relative p-1 bg-black rounded-lg shadow-2xl neon-border-magenta"
        style={{ width: '400px', height: '400px' }}
      >
        <div className="grid w-full h-full grid-cols-20 grid-rows-20">
          {/* Background Grid */}
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-white/5" />
          ))}

          {/* Snake */}
          {snake.map((segment, i) => (
            <div
              key={i}
              className={`absolute rounded-[2px] transition-all duration-150 ${
                i === 0 ? 'bg-cyan-400 neon-glow-cyan z-10' : 'bg-cyan-600/60'
              }`}
              style={{
                width: '18px',
                height: '18px',
                left: `${segment.x * 20 + 1}px`,
                top: `${segment.y * 20 + 1}px`,
              }}
            />
          ))}

          {/* Food */}
          <motion.div
            animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 180, 270, 360]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute bg-magenta-500 neon-border-magenta rounded-full z-20"
            style={{
              backgroundColor: '#ff00ff',
              boxShadow: '0 0 10px #ff00ff',
              width: '14px',
              height: '14px',
              left: `${food.x * 20 + 3}px`,
              top: `${food.y * 20 + 3}px`,
            }}
          />
        </div>

        <AnimatePresence>
          {(!isStarted || gameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <h2 className="mb-4 text-4xl font-black tracking-tighter text-white neon-text-magenta">
                {gameOver ? 'GAME OVER' : 'READY?'}
              </h2>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 font-bold transition-all bg-black border-2 border-cyan-400 text-cyan-400 group hover:bg-cyan-400 hover:text-black neon-border-cyan"
              >
                {gameOver ? <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" /> : <Play className="w-5 h-5" />}
                {gameOver ? 'REPLAY' : 'START GAME'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-xs font-mono text-white/40">
        USE ARROW KEYS TO NAVIGATE THE GRID
      </div>
    </div>
  );
}
