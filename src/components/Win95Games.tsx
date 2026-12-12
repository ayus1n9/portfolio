"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { playKeyBlip, playCommandSuccess, playAlertBuzzer } from "@/utils/audio";

export type PixelGameId = "minesweeper" | "snake" | "tetris" | "pong";

export const PIXEL_GAMES_META: { id: PixelGameId; title: string; exe: string; iconLabel: string }[] = [
  { id: "minesweeper", title: "Minesweeper", exe: "MINESWEEPER.EXE", iconLabel: "*" },
  { id: "snake", title: "Pixel Snake", exe: "SNAKE.EXE", iconLabel: "~" },
  { id: "tetris", title: "Brick Stack", exe: "TETRIS.EXE", iconLabel: "#" },
  { id: "pong", title: "Retro Pong", exe: "PONG.EXE", iconLabel: "|" },
];

/* ---------------------------------------------------------
   1. MINESWEEPER (9x9, 10 mines)
--------------------------------------------------------- */
interface MineCell {
  mine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
}

const MINE_ROWS = 9;
const MINE_COLS = 9;
const MINE_TOTAL = 10;

function createMineBoard(): MineCell[][] {
  const board: MineCell[][] = Array.from({ length: MINE_ROWS }, () =>
    Array.from({ length: MINE_COLS }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adjacent: 0,
    }))
  );

  let placed = 0;
  while (placed < MINE_TOTAL) {
    const r = Math.floor(Math.random() * MINE_ROWS);
    const c = Math.floor(Math.random() * MINE_COLS);
    if (!board[r][c].mine) {
      board[r][c].mine = true;
      placed++;
    }
  }

  for (let r = 0; r < MINE_ROWS; r++) {
    for (let c = 0; c < MINE_COLS; c++) {
      if (board[r][c].mine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < MINE_ROWS && nc >= 0 && nc < MINE_COLS && board[nr][nc].mine) {
            count++;
          }
        }
      }
      board[r][c].adjacent = count;
    }
  }

  return board;
}

function MinesweeperGame() {
  const [board, setBoard] = useState<MineCell[][]>(() => createMineBoard());
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const [flagMode, setFlagMode] = useState(false);

  const reset = () => {
    setBoard(createMineBoard());
    setStatus("playing");
  };

  const revealCell = (r: number, c: number) => {
    if (status !== "playing") return;
    const cell = board[r][c];
    if (flagMode) {
      toggleFlag(r, c);
      return;
    }
    if (cell.revealed || cell.flagged) return;

    const next = board.map((row) => row.map((item) => ({ ...item })));

    if (next[r][c].mine) {
      next.forEach((row) =>
        row.forEach((item) => {
          if (item.mine) item.revealed = true;
        })
      );
      setBoard(next);
      setStatus("lost");
      playAlertBuzzer();
      return;
    }

    const flood = (rr: number, cc: number) => {
      if (rr < 0 || rr >= MINE_ROWS || cc < 0 || cc >= MINE_COLS) return;
      const target = next[rr][cc];
      if (target.revealed || target.flagged || target.mine) return;
      target.revealed = true;
      if (target.adjacent === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr !== 0 || dc !== 0) flood(rr + dr, cc + dc);
          }
        }
      }
    };

    flood(r, c);

    const unrevealedSafe = next.flat().filter((item) => !item.mine && !item.revealed).length;
    setBoard(next);
    if (unrevealedSafe === 0) {
      setStatus("won");
      playCommandSuccess();
    } else {
      playKeyBlip();
    }
  };

  const toggleFlag = (r: number, c: number) => {
    if (status !== "playing") return;
    if (board[r][c].revealed) return;
    const next = board.map((row) => row.map((item) => ({ ...item })));
    next[r][c].flagged = !next[r][c].flagged;
    setBoard(next);
    playKeyBlip();
  };

  const flagsUsed = board.flat().filter((c) => c.flagged).length;
  const minesLeft = MINE_TOTAL - flagsUsed;

  const numColor = (n: number) => {
    switch (n) {
      case 1:
        return "text-[#0000FF]";
      case 2:
        return "text-[#008000]";
      case 3:
        return "text-[#FF0000]";
      case 4:
        return "text-[#000080]";
      default:
        return "text-[#800000]";
    }
  };

  return (
    <div className="space-y-2 select-none flex flex-col items-center">
      {/* Header Bar */}
      <div className="win95-sunken bg-[#C0C0C0] px-2 py-1.5 w-full flex items-center justify-between gap-2">
        <div className="bg-black text-[#FF0000] font-dos text-[16px] px-2 py-0.5 border border-[#808080] min-w-[44px] text-center">
          {String(minesLeft).padStart(3, "0")}
        </div>
        <button
          type="button"
          onClick={reset}
          className="win95-btn px-2.5 py-0.5 text-[12px] font-bold text-black cursor-pointer"
          title="Restart Minesweeper"
        >
          {status === "lost" ? "X_X" : status === "won" ? "B)" : ":)"}
        </button>
        <button
          type="button"
          onClick={() => setFlagMode((f) => !f)}
          className={`${flagMode ? "win95-sunken bg-[#DFDFDF]" : "win95-btn"} px-2 py-0.5 text-[11px] font-bold text-black cursor-pointer`}
          title="Toggle Flag Mode (for touch/click)"
        >
          FLAG: {flagMode ? "ON" : "OFF"}
        </button>
      </div>

      {/* 9x9 Grid */}
      <div className="win95-sunken p-1 bg-[#C0C0C0] inline-grid grid-cols-9">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => revealCell(r, c)}
              onContextMenu={(e) => {
                e.preventDefault();
                toggleFlag(r, c);
              }}
              aria-label={`Row ${r + 1} Col ${c + 1}`}
              className={`w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] font-dos font-bold text-[15px] flex items-center justify-center cursor-pointer ${
                cell.revealed
                  ? cell.mine
                    ? "bg-[#FF0000] border border-[#808080] text-black"
                    : "bg-[#C0C0C0] border border-[#808080]"
                  : "win95-btn"
              }`}
            >
              {cell.revealed
                ? cell.mine
                  ? "*"
                  : cell.adjacent > 0
                  ? <span className={numColor(cell.adjacent)}>{cell.adjacent}</span>
                  : ""
                : cell.flagged
                ? <span className="text-[#CC0000]">F</span>
                : ""}
            </button>
          ))
        )}
      </div>

      <div className="text-[11px] font-dos text-black">
        {status === "won"
          ? "CLEARED! All mines flagged safely."
          : status === "lost"
          ? "BOOM! Click :) to try again."
          : "Left-click reveal | Right-click or FLAG toggle."}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   2. PIXEL SNAKE (16x16 grid)
--------------------------------------------------------- */
const SNAKE_GRID = 16;

function SnakeGame() {
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 },
  ]);
  const [food, setFood] = useState<{ x: number; y: number }>({ x: 12, y: 8 });
  const dirRef = useRef<{ x: number; y: number }>({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const spawnFood = useCallback((occupied: { x: number; y: number }[]) => {
    let candidate = { x: 0, y: 0 };
    for (let i = 0; i < 64; i++) {
      candidate = {
        x: Math.floor(Math.random() * SNAKE_GRID),
        y: Math.floor(Math.random() * SNAKE_GRID),
      };
      if (!occupied.some((p) => p.x === candidate.x && p.y === candidate.y)) break;
    }
    return candidate;
  }, []);

  const reset = () => {
    const start = [
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 },
    ];
    dirRef.current = { x: 1, y: 0 };
    setSnake(start);
    setFood(spawnFood(start));
    setScore(0);
    setGameOver(false);
  };

  const changeDir = useCallback((nx: number, ny: number) => {
    if (dirRef.current.x === -nx && dirRef.current.y === -ny) return;
    dirRef.current = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        changeDir(0, -1);
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        changeDir(0, 1);
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        changeDir(-1, 0);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        changeDir(1, 0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [changeDir]);

  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => {
      setSnake((prev) => {
        const head = {
          x: prev[0].x + dirRef.current.x,
          y: prev[0].y + dirRef.current.y,
        };
        if (
          head.x < 0 ||
          head.x >= SNAKE_GRID ||
          head.y < 0 ||
          head.y >= SNAKE_GRID ||
          prev.some((p) => p.x === head.x && p.y === head.y)
        ) {
          setGameOver(true);
          playAlertBuzzer();
          return prev;
        }
        const ate = head.x === food.x && head.y === food.y;
        const nextSnake = ate ? [head, ...prev] : [head, ...prev.slice(0, -1)];
        if (ate) {
          setScore((s) => s + 10);
          setFood(spawnFood(nextSnake));
          playCommandSuccess();
        }
        return nextSnake;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [gameOver, food, spawnFood]);

  return (
    <div className="space-y-2 flex flex-col items-center select-none">
      <div className="win95-sunken bg-[#C0C0C0] px-2 py-1 w-full flex items-center justify-between text-[12px] font-dos">
        <span className="font-bold text-black">SCORE: {score}</span>
        <button type="button" onClick={reset} className="win95-btn px-2 py-0.5 text-[11px] font-bold text-black cursor-pointer">
          RESTART
        </button>
      </div>

      <div
        className="win95-sunken bg-black grid"
        style={{
          gridTemplateColumns: `repeat(${SNAKE_GRID}, 14px)`,
          gridTemplateRows: `repeat(${SNAKE_GRID}, 14px)`,
        }}
      >
        {Array.from({ length: SNAKE_GRID * SNAKE_GRID }).map((_, idx) => {
          const x = idx % SNAKE_GRID;
          const y = Math.floor(idx / SNAKE_GRID);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isBody = !isHead && snake.some((p) => p.x === x && p.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={idx}
              className={
                isHead
                  ? "bg-[#FFFFFF]"
                  : isBody
                  ? "bg-[#55FF55] border border-[#003300]"
                  : isFood
                  ? "bg-[#FF5555]"
                  : "bg-[#000000]"
              }
            />
          );
        })}
      </div>

      {gameOver && <div className="text-[#CC0000] font-bold font-dos text-[13px]">GAME OVER!</div>}

      {/* On-screen D-Pad */}
      <div className="grid grid-cols-3 gap-1 w-[126px]">
        <div />
        <button type="button" onClick={() => changeDir(0, -1)} className="win95-btn py-1 text-[11px] font-bold cursor-pointer">
          UP
        </button>
        <div />
        <button type="button" onClick={() => changeDir(-1, 0)} className="win95-btn py-1 text-[11px] font-bold cursor-pointer">
          LF
        </button>
        <button type="button" onClick={() => changeDir(0, 1)} className="win95-btn py-1 text-[11px] font-bold cursor-pointer">
          DN
        </button>
        <button type="button" onClick={() => changeDir(1, 0)} className="win95-btn py-1 text-[11px] font-bold cursor-pointer">
          RT
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   3. BRICK STACK / TETRIS (10x16 grid)
--------------------------------------------------------- */
const T_COLS = 10;
const T_ROWS = 16;
const SHAPES: { shape: number[][]; color: string }[] = [
  { shape: [[1, 1, 1, 1]], color: "#55FFFF" },
  { shape: [[1, 1], [1, 1]], color: "#FFFF55" },
  { shape: [[0, 1, 0], [1, 1, 1]], color: "#FF55FF" },
  { shape: [[1, 0, 0], [1, 1, 1]], color: "#55FF55" },
  { shape: [[0, 0, 1], [1, 1, 1]], color: "#FFB000" },
  { shape: [[1, 1, 0], [0, 1, 1]], color: "#FF5555" },
];

function randomPiece() {
  const item = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  return {
    matrix: item.shape.map((r) => [...r]),
    color: item.color,
    x: Math.floor((T_COLS - item.shape[0].length) / 2),
    y: 0,
  };
}

function TetrisGame() {
  const [grid, setGrid] = useState<(string | null)[][]>(() =>
    Array.from({ length: T_ROWS }, () => Array(T_COLS).fill(null))
  );
  const [piece, setPiece] = useState(() => randomPiece());
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);

  const collides = useCallback(
    (mat: number[][], px: number, py: number, g: (string | null)[][]) => {
      for (let r = 0; r < mat.length; r++) {
        for (let c = 0; c < mat[r].length; c++) {
          if (!mat[r][c]) continue;
          const nx = px + c;
          const ny = py + r;
          if (nx < 0 || nx >= T_COLS || ny >= T_ROWS) return true;
          if (ny >= 0 && g[ny][nx] !== null) return true;
        }
      }
      return false;
    },
    []
  );

  const stepDown = useCallback(() => {
    if (over) return;
    if (!collides(piece.matrix, piece.x, piece.y + 1, grid)) {
      setPiece((p) => ({ ...p, y: p.y + 1 }));
      return;
    }

    // Lock piece
    const nextGrid = grid.map((r) => [...r]);
    piece.matrix.forEach((row, r) =>
      row.forEach((val, c) => {
        if (val && piece.y + r >= 0 && piece.y + r < T_ROWS) {
          nextGrid[piece.y + r][piece.x + c] = piece.color;
        }
      })
    );

    // Clear full lines
    let cleared = 0;
    const filtered = nextGrid.filter((row) => {
      const full = row.every((cell) => cell !== null);
      if (full) cleared++;
      return !full;
    });
    while (filtered.length < T_ROWS) {
      filtered.unshift(Array(T_COLS).fill(null));
    }

    if (cleared > 0) {
      setScore((s) => s + cleared * 100);
      playCommandSuccess();
    }

    const spawned = randomPiece();
    if (collides(spawned.matrix, spawned.x, spawned.y, filtered)) {
      setGrid(filtered);
      setOver(true);
      playAlertBuzzer();
    } else {
      setGrid(filtered);
      setPiece(spawned);
    }
  }, [over, collides, piece, grid]);

  const moveX = useCallback(
    (dx: number) => {
      if (over) return;
      if (!collides(piece.matrix, piece.x + dx, piece.y, grid)) {
        setPiece((p) => ({ ...p, x: p.x + dx }));
        playKeyBlip();
      }
    },
    [over, collides, piece, grid]
  );

  const rotatePiece = useCallback(() => {
    if (over) return;
    const rotated = piece.matrix[0].map((_, c) => piece.matrix.map((r) => r[c]).reverse());
    if (!collides(rotated, piece.x, piece.y, grid)) {
      setPiece((p) => ({ ...p, matrix: rotated }));
      playKeyBlip();
    }
  }, [over, collides, piece, grid]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveX(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveX(1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepDown();
      } else if (e.key === "ArrowUp" || e.key === " ") {
        e.preventDefault();
        rotatePiece();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moveX, stepDown, rotatePiece]);

  useEffect(() => {
    if (over) return;
    const t = setInterval(stepDown, 420);
    return () => clearInterval(t);
  }, [over, stepDown]);

  const reset = () => {
    setGrid(Array.from({ length: T_ROWS }, () => Array(T_COLS).fill(null)));
    setPiece(randomPiece());
    setScore(0);
    setOver(false);
  };

  return (
    <div className="space-y-2 flex flex-col items-center select-none">
      <div className="win95-sunken bg-[#C0C0C0] px-2 py-1 w-full flex items-center justify-between text-[12px] font-dos">
        <span className="font-bold text-black">SCORE: {score}</span>
        <button type="button" onClick={reset} className="win95-btn px-2 py-0.5 text-[11px] font-bold text-black cursor-pointer">
          RESTART
        </button>
      </div>

      <div
        className="win95-sunken bg-black grid"
        style={{
          gridTemplateColumns: `repeat(${T_COLS}, 14px)`,
          gridTemplateRows: `repeat(${T_ROWS}, 14px)`,
        }}
      >
        {Array.from({ length: T_ROWS * T_COLS }).map((_, idx) => {
          const c = idx % T_COLS;
          const r = Math.floor(idx / T_COLS);
          let fill = grid[r][c];
          const pr = r - piece.y;
          const pc = c - piece.x;
          if (
            !fill &&
            pr >= 0 &&
            pr < piece.matrix.length &&
            pc >= 0 &&
            pc < piece.matrix[0].length &&
            piece.matrix[pr][pc]
          ) {
            fill = piece.color;
          }
          return (
            <div
              key={idx}
              style={{ backgroundColor: fill || "#000000" }}
              className={fill ? "border border-black/60" : "border border-[#111111]"}
            />
          );
        })}
      </div>

      {over && <div className="text-[#CC0000] font-bold font-dos text-[13px]">STACK FULL!</div>}

      <div className="flex items-center gap-1.5">
        <button type="button" onClick={() => moveX(-1)} className="win95-btn px-2.5 py-1 text-[11px] font-bold cursor-pointer">
          LF
        </button>
        <button type="button" onClick={rotatePiece} className="win95-btn px-2.5 py-1 text-[11px] font-bold cursor-pointer">
          ROT
        </button>
        <button type="button" onClick={stepDown} className="win95-btn px-2.5 py-1 text-[11px] font-bold cursor-pointer">
          DRP
        </button>
        <button type="button" onClick={() => moveX(1)} className="win95-btn px-2.5 py-1 text-[11px] font-bold cursor-pointer">
          RT
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   4. RETRO PONG (Pixel Canvas 260x180)
--------------------------------------------------------- */
function PongGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    pY: 70,
    aiY: 70,
    bX: 130,
    bY: 90,
    vX: 2.2,
    vY: 1.7,
    pScore: 0,
    aiScore: 0,
  });
  const [scores, setScores] = useState({ p: 0, ai: 0 });

  const movePaddle = (dy: number) => {
    const s = stateRef.current;
    s.pY = Math.max(4, Math.min(136, s.pY + dy));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        movePaddle(-14);
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        movePaddle(14);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let animId: number;
    const render = () => {
      const s = stateRef.current;
      s.bX += s.vX;
      s.bY += s.vY;

      if (s.bY <= 4 || s.bY >= 172) s.vY *= -1;

      // AI tracking
      if (s.aiY + 20 < s.bY) s.aiY = Math.min(136, s.aiY + 1.65);
      if (s.aiY + 20 > s.bY) s.aiY = Math.max(4, s.aiY - 1.65);

      // Left player paddle collision
      if (s.bX <= 16 && s.bX >= 8 && s.bY >= s.pY - 4 && s.bY <= s.pY + 42) {
        s.vX = Math.abs(s.vX);
        playKeyBlip();
      }
      // Right AI paddle collision
      if (s.bX >= 240 && s.bX <= 248 && s.bY >= s.aiY - 4 && s.bY <= s.aiY + 42) {
        s.vX = -Math.abs(s.vX);
        playKeyBlip();
      }

      // Score checks
      if (s.bX < 0) {
        s.aiScore++;
        s.bX = 130;
        s.bY = 90;
        s.vX = 2.2;
        setScores({ p: s.pScore, ai: s.aiScore });
        playAlertBuzzer();
      } else if (s.bX > 260) {
        s.pScore++;
        s.bX = 130;
        s.bY = 90;
        s.vX = -2.2;
        setScores({ p: s.pScore, ai: s.aiScore });
        playCommandSuccess();
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, 260, 180);

          // Center pixel net
          ctx.fillStyle = "#444444";
          for (let y = 4; y < 176; y += 12) {
            ctx.fillRect(129, y, 2, 6);
          }

          // Paddles & pixel ball
          ctx.fillStyle = "#55FF55";
          ctx.fillRect(10, s.pY, 6, 40);
          ctx.fillStyle = "#55FFFF";
          ctx.fillRect(244, s.aiY, 6, 40);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(s.bX - 3, s.bY - 3, 6, 6);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const reset = () => {
    stateRef.current = {
      pY: 70,
      aiY: 70,
      bX: 130,
      bY: 90,
      vX: 2.2,
      vY: 1.7,
      pScore: 0,
      aiScore: 0,
    };
    setScores({ p: 0, ai: 0 });
  };

  return (
    <div className="space-y-2 flex flex-col items-center select-none">
      <div className="win95-sunken bg-[#C0C0C0] px-2 py-1 w-full flex items-center justify-between text-[12px] font-dos">
        <span className="font-bold text-black">
          YOU {scores.p} : {scores.ai} CPU
        </span>
        <button type="button" onClick={reset} className="win95-btn px-2 py-0.5 text-[11px] font-bold text-black cursor-pointer">
          RESET
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={260}
        height={180}
        className="win95-sunken bg-black block max-w-full"
      />

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => movePaddle(-18)} className="win95-btn px-4 py-1 text-[11px] font-bold cursor-pointer">
          UP (W)
        </button>
        <button type="button" onClick={() => movePaddle(18)} className="win95-btn px-4 py-1 text-[11px] font-bold cursor-pointer">
          DOWN (S)
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   WIN95 GAME WINDOW SHELL
--------------------------------------------------------- */
export default function Win95GameWindow({
  gameId,
  onClose,
}: {
  gameId: PixelGameId;
  onClose: () => void;
}) {
  const meta = PIXEL_GAMES_META.find((g) => g.id === gameId) || PIXEL_GAMES_META[0];

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bottom-[32px] z-40 flex items-center justify-center p-2 bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <div className="win95-outset bg-[#C0C0C0] p-0.5 font-win95 max-w-[330px] w-full">
        {/* Navy Title Bar */}
        <div className="bg-[#000080] text-white px-1.5 py-1 flex items-center justify-between gap-2 select-none">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="inline-flex items-center justify-center w-[14px] h-[14px] bg-black text-[#55FF55] font-dos text-[11px] font-bold border border-white">
              {meta.iconLabel}
            </span>
            <span className="font-bold text-[12px] truncate">{meta.exe}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${meta.title}`}
            className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[11px] leading-none cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Game Body */}
        <div className="p-2.5 bg-[#C0C0C0]">
          {gameId === "minesweeper" && <MinesweeperGame />}
          {gameId === "snake" && <SnakeGame />}
          {gameId === "tetris" && <TetrisGame />}
          {gameId === "pong" && <PongGame />}
        </div>
      </div>
    </div>
  );
}
