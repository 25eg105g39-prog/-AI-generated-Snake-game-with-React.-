import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 200;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<number>();

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setScore(0);
    setGameOver(false);
    setDirection({ x: 1, y: 0 });
  };

  const moveSnake = useCallback(() => {
    if (gameOver) return;

    setSnake((prev) => {
      const newSnake = [...prev];
      const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return prev;
      }

      // Self collision
      for (let i = 1; i < newSnake.length; i++) {
        if (newSnake[i].x === head.x && newSnake[i].y === head.y) {
          setGameOver(true);
          return prev;
        }
      }

      newSnake.unshift(head);

      // Food eating
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => {
            const newScore = s + 10;
            onScoreUpdate(newScore);
            return newScore;
        });
        setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = window.setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(gameLoopRef.current);
  }, [moveSnake]);

  return (
    <div className="relative border-4 border-cyan-500 bg-black shadow-[0_0_20px_#00ffff]">
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }} className="w-80 h-80">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div key={i} className={`border border-gray-900 ${isSnake ? 'bg-magenta-500' : isFood ? 'bg-cyan-400' : 'bg-black'}`} />
          );
        })}
      </div>
      {gameOver && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center">
          <p className="text-magenta-500 text-3xl font-bold mb-4 glitch-text">GAME OVER</p>
          <button onClick={resetGame} className="px-6 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-500">Restart</button>
        </div>
      )}
    </div>
  );
}
