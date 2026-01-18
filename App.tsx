
import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameState, GameMode } from './types';
import { WINNING_COMBINATIONS, INITIAL_BOARD, PLAYER_COLORS } from './constants';
import { getRandomMove, getBestMove } from './services/aiLogic';
import Cell from './components/Cell';
import Scoreboard from './components/Scoreboard';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    board: INITIAL_BOARD,
    currentPlayer: 'X',
    winner: null,
    winningLine: null,
    scores: { X: 0, O: 0, Draw: 0 },
    mode: GameMode.PVP
  });

  const checkWinner = (board: Player[]): { winner: Player | 'Draw' | null; line: number[] | null } => {
    for (const line of WINNING_COMBINATIONS) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    if (board.every(cell => cell !== null)) return { winner: 'Draw', line: null };
    return { winner: null, line: null };
  };

  const handleCellClick = useCallback((index: number) => {
    if (state.board[index] || state.winner) return;

    const newBoard = [...state.board];
    newBoard[index] = state.currentPlayer;
    
    const { winner, line } = checkWinner(newBoard);
    
    setState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      winner,
      winningLine: line,
      scores: winner 
        ? { ...prev.scores, [winner]: prev.scores[winner as keyof typeof prev.scores] + 1 }
        : prev.scores
    }));
  }, [state.board, state.winner, state.currentPlayer]);

  // CPU Move Logic
  useEffect(() => {
    if (state.winner || state.mode === GameMode.PVP || state.currentPlayer === 'X') return;

    const timer = setTimeout(() => {
      let cpuMove: number;
      if (state.mode === GameMode.CPU_EASY) {
        cpuMove = getRandomMove(state.board);
      } else {
        cpuMove = getBestMove(state.board, 'O');
      }

      if (cpuMove !== -1) {
        handleCellClick(cpuMove);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [state.currentPlayer, state.mode, state.winner, state.board, handleCellClick]);

  const resetGame = () => {
    setState(prev => ({
      ...prev,
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      winningLine: null
    }));
  };

  const setMode = (mode: GameMode) => {
    setState(prev => ({
      ...prev,
      mode,
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      scores: { X: 0, O: 0, Draw: 0 }
    }));
  };

  const getStatus = () => {
    if (state.winner === 'Draw') return "It's a Draw!";
    if (state.winner) return `Winner: Player ${state.winner}`;
    return `Player ${state.currentPlayer}'s Turn`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-blue-400 via-purple-500 to-rose-400 bg-clip-text text-transparent italic">
          TIC TAC TOE
        </h1>
        <p className="text-slate-400 font-semibold tracking-widest text-sm uppercase">Ultimate Royale Edition</p>
      </div>

      <Scoreboard scores={state.scores} mode={state.mode} />

      {/* Mode Select */}
      <div className="flex bg-slate-800/50 p-1 rounded-xl mb-8 glass">
        <button 
          onClick={() => setMode(GameMode.PVP)}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${state.mode === GameMode.PVP ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          PvP
        </button>
        <button 
          onClick={() => setMode(GameMode.CPU_EASY)}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${state.mode === GameMode.CPU_EASY ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          CPU Easy
        </button>
        <button 
          onClick={() => setMode(GameMode.CPU_HARD)}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${state.mode === GameMode.CPU_HARD ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          CPU Impossible
        </button>
      </div>

      {/* Game Board */}
      <div className="relative group">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 p-3 sm:p-4 rounded-3xl glass shadow-2xl">
          {state.board.map((cell, idx) => (
            <Cell
              key={idx}
              value={cell}
              onClick={() => handleCellClick(idx)}
              isWinningCell={state.winningLine?.includes(idx) ?? false}
              disabled={!!state.winner || (state.mode !== GameMode.PVP && state.currentPlayer === 'O')}
            />
          ))}
        </div>
      </div>

      {/* Status & Reset */}
      <div className="mt-8 text-center">
        <div className={`text-2xl font-bold mb-4 ${state.winner ? 'animate-bounce text-green-400' : 'text-slate-300'}`}>
          {getStatus()}
        </div>
        <button
          onClick={resetGame}
          className="px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-blue-100 transition-all hover:scale-105 active:scale-95 shadow-xl"
        >
          Reset Match
        </button>
      </div>

      <footer className="mt-auto pt-12 text-slate-600 text-xs font-medium tracking-widest uppercase">
        Developed for World-Class Players
      </footer>
    </div>
  );
};

export default App;
