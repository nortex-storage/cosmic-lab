"use client";

import { useState } from "react";

type Player = "X" | "O" | null;

export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const getStatus = () => {
    if (winner) return `Winner: ${winner}`;
    if (isDraw) return "It's a Draw!";
    return `Next Player: ${isXNext ? "X" : "O"}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-slate-100">Tic Tac Toe</h2>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            disabled={!!cell || !!winner}
            className={`w-24 h-24 flex items-center justify-center bg-slate-800 rounded-2xl text-5xl font-black transition-all ${
              cell === "X" ? "text-blue-400" : "text-emerald-400"
            } ${!cell && !winner ? "hover:bg-slate-700 hover:scale-105" : ""}`}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="text-xl font-bold text-slate-200 mb-6 py-2 px-6 bg-slate-800 rounded-full border border-slate-700">
        {getStatus()}
      </div>
      <button
        onClick={resetGame}
        className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
      >
        New Game
      </button>
    </div>
  );
}

function calculateWinner(board: Player[]) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}
