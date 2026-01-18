
import React from 'react';
import { GameMode } from '../types';

interface ScoreboardProps {
  scores: { X: number; O: number; Draw: number };
  mode: GameMode;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ scores, mode }) => {
  return (
    <div className="flex gap-4 mb-8 w-full max-w-md">
      <div className="flex-1 glass p-4 rounded-2xl text-center border-b-4 border-blue-500">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
          Player X
        </div>
        <div className="text-3xl font-black text-blue-400">{scores.X}</div>
      </div>
      <div className="flex-1 glass p-4 rounded-2xl text-center border-b-4 border-slate-500">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
          Draws
        </div>
        <div className="text-3xl font-black text-slate-200">{scores.Draw}</div>
      </div>
      <div className="flex-1 glass p-4 rounded-2xl text-center border-b-4 border-rose-500">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
          {mode === GameMode.PVP ? 'Player O' : 'CPU'}
        </div>
        <div className="text-3xl font-black text-rose-400">{scores.O}</div>
      </div>
    </div>
  );
};

export default Scoreboard;
