
export const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export const INITIAL_BOARD = Array(9).fill(null);

export const PLAYER_COLORS = {
  X: 'text-blue-400',
  O: 'text-rose-400',
  X_BG: 'bg-blue-400',
  O_BG: 'bg-rose-400'
};
