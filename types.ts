
export type Player = 'X' | 'O' | null;

export enum GameMode {
  PVP = 'PVP',
  CPU_EASY = 'CPU_EASY',
  CPU_HARD = 'CPU_HARD'
}

export interface GameState {
  board: Player[];
  currentPlayer: 'X' | 'O';
  winner: Player | 'Draw';
  winningLine: number[] | null;
  scores: {
    X: number;
    O: number;
    Draw: number;
  };
  mode: GameMode;
}
