
import { Player } from '../types';
import { WINNING_COMBINATIONS } from '../constants';

const checkWinner = (board: Player[]): Player | 'Draw' | null => {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(cell => cell !== null)) return 'Draw';
  return null;
};

// Random move for CPU Easy
export const getRandomMove = (board: Player[]): number => {
  const availableMoves = board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val): val is number => val !== null);
  
  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
};

// Minimax algorithm for CPU Hard (Unbeatable)
export const getBestMove = (board: Player[], aiPlayer: 'X' | 'O'): number => {
  const opponent = aiPlayer === 'X' ? 'O' : 'X';

  const minimax = (currentBoard: Player[], isMaximizing: boolean): number => {
    const result = checkWinner(currentBoard);
    if (result === aiPlayer) return 10;
    if (result === opponent) return -10;
    if (result === 'Draw') return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = aiPlayer;
          const score = minimax(currentBoard, false);
          currentBoard[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = opponent;
          const score = minimax(currentBoard, true);
          currentBoard[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  };

  let bestMove = -1;
  let bestScore = -Infinity;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = aiPlayer;
      const score = minimax(board, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return bestMove;
};
