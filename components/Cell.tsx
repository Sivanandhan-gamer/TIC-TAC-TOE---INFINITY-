
import React from 'react';
import { Player } from '../types';
import { PLAYER_COLORS } from '../constants';

interface CellProps {
  value: Player;
  onClick: () => void;
  isWinningCell: boolean;
  disabled: boolean;
}

const Cell: React.FC<CellProps> = ({ value, onClick, isWinningCell, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || !!value}
      className={`
        relative h-24 w-24 sm:h-32 sm:w-32 rounded-xl transition-all duration-300
        flex items-center justify-center text-5xl sm:text-6xl font-black
        ${!value && !disabled ? 'hover:bg-slate-700/50 cursor-pointer active:scale-95' : 'cursor-default'}
        ${isWinningCell ? (value === 'X' ? 'bg-blue-500/30 ring-4 ring-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'bg-rose-500/30 ring-4 ring-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.5)]') : 'bg-slate-800/40'}
        glass
      `}
    >
      {value && (
        <span className={`
          transform transition-all duration-500 scale-100 animate-[bounce_0.4s_ease-out]
          ${value === 'X' ? PLAYER_COLORS.X : PLAYER_COLORS.O}
        `}>
          {value}
        </span>
      )}
    </button>
  );
};

export default Cell;
