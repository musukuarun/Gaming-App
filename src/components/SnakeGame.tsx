import { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const snake = useRef([{ x: 10, y: 10 }]);
  const food = useRef({ x: 15, y: 15 });
  const direction = useRef({ x: 0, y: -1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gameLoop = setInterval(() => {
      if (gameOver) return;

      // Update position
      const head = { x: snake.current[0].x + direction.current.x, y: snake.current[0].y + direction.current.y };
      
      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Self collision
      if (snake.current.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      snake.current.unshift(head);

      // Eat food
      if (head.x === food.current.x && head.y === food.current.y) {
        setScore(s => {
            const newScore = s + 10;
            onScoreUpdate(newScore);
            return newScore;
        });
        food.current = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
      } else {
        snake.current.pop();
      }

      // Draw
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#10b981'; // emerald-500
      snake.current.forEach(segment => ctx.fillRect(segment.x * CELL_SIZE, segment.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1));

      ctx.fillStyle = '#f43f5e'; // rose-500
      ctx.fillRect(food.current.x * CELL_SIZE, food.current.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);

    }, 150);

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.current.y === 0) direction.current = { x: 0, y: -1 }; break;
        case 'ArrowDown': if (direction.current.y === 0) direction.current = { x: 0, y: 1 }; break;
        case 'ArrowLeft': if (direction.current.x === 0) direction.current = { x: -1, y: 0 }; break;
        case 'ArrowRight': if (direction.current.x === 0) direction.current = { x: 1, y: 0 }; break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(gameLoop);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameOver, onScoreUpdate]);

  return (
    <div className="relative flex flex-col items-center gap-4 bg-gray-950 p-6 border-4 border-neon-cyan shadow-[0_0_15px_rgba(0,255,255,0.5)]">
      <div className="flex items-center gap-2 text-neon-magenta font-mono text-sm">
        <Trophy size={16} />
        SCORE:{score}
      </div>
      <canvas ref={canvasRef} width={GRID_SIZE * CELL_SIZE} height={GRID_SIZE * CELL_SIZE} className="border-2 border-neon-magenta bg-black"></canvas>
      {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex items-center justify-center">
            <button className="bg-neon-magenta text-black px-6 py-2 rounded-none font-bold hover:bg-neon-cyan transition-colors" onClick={() => window.location.reload()}>RETRY</button>
          </div>
      )}
    </div>
  );
}
