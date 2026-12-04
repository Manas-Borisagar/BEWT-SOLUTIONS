"use client";

import { useEffect, useState } from "react";

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 15;
const INITIAL_SNAKE: Point[] = [{ x: 7, y: 7 }];
const INITIAL_FOOD: Point = { x: 4, y: 4 };

// 3. (B) Basic Snake Game using Client Component
export default function SnakeGamePage() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>(INITIAL_FOOD);
  const [dir, setDir] = useState<Point>({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowUp") setDir((d) => (d.y === 1 ? d : { x: 0, y: -1 }));
      if (e.key === "ArrowDown") setDir((d) => (d.y === -1 ? d : { x: 0, y: 1 }));
      if (e.key === "ArrowLeft") setDir((d) => (d.x === 1 ? d : { x: -1, y: 0 }));
      if (e.key === "ArrowRight") setDir((d) => (d.x === -1 ? d : { x: 1, y: 0 }));
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (gameOver) return;

    const timer = setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };

        // Check wall or self collision
        const hitWall =
          head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
        const hitSelf = prev.some((p) => p.x === head.x && p.y === head.y);

        if (hitWall || hitSelf) {
          setGameOver(true);
          return prev;
        }

        const nextSnake = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          setFood({
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
          });
        } else {
          nextSnake.pop();
        }
        return nextSnake;
      });
    }, 180);

    return () => clearInterval(timer);
  }, [dir, food, gameOver]);

  function resetGame() {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDir({ x: 1, y: 0 });
    setGameOver(false);
  }

  return (
    <div>
      <h1>Snake Game</h1>
      <p>Score: {snake.length - 1} (Use Arrow Keys)</p>
      {gameOver && <p style={{ color: "crimson", fontWeight: "bold" }}>Game Over!</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
          gap: 1,
          background: "#cbd5e1",
          width: "fit-content",
          marginTop: 10,
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const isSnake = snake.some((p) => p.x === x && p.y === y);
          const isFood = food.x === x && food.y === y;

          let bg = "white";
          if (isSnake) bg = "#16a34a";
          if (isFood) bg = "#dc2626";

          return <div key={idx} style={{ width: 20, height: 20, background: bg }} />;
        })}
      </div>

      <button type="button" onClick={resetGame} style={{ marginTop: 12, padding: "8px 14px" }}>
        Restart
      </button>
    </div>
  );
}
