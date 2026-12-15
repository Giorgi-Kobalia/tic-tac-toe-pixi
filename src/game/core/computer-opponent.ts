import { GAME_CONFIG, WINNING_COMBOS } from "../config/game.config";
import type { GameStateSnapshot, WinningCombo } from "../types/game.types";

export class ComputerOpponent {
  constructor(private readonly winningCombos: readonly WinningCombo[] = WINNING_COMBOS) {}

  chooseMove(state: GameStateSnapshot): number | null {
    const occupied = new Set(state.occupiedCells);
    const available = this.getAvailableCells(occupied);
    if (available.length === 0) {
      return null;
    }

    const winningMove = this.findCompletingMove(state.computerMoves, occupied);
    if (winningMove !== null) {
      return winningMove;
    }

    const blockingMove = this.findCompletingMove(state.playerMoves, occupied);
    if (blockingMove !== null) {
      return blockingMove;
    }

    if (!occupied.has(GAME_CONFIG.CENTER_CELL)) {
      return GAME_CONFIG.CENTER_CELL;
    }

    const openCorners = GAME_CONFIG.CORNER_CELLS.filter((cell) => !occupied.has(cell));
    if (openCorners.length > 0) {
      return this.pickRandom(openCorners);
    }

    return this.pickRandom(available);
  }

  private findCompletingMove(
    moves: readonly number[],
    occupied: ReadonlySet<number>
  ): number | null {
    for (const combo of this.winningCombos) {
      let ownedCount = 0;
      let emptyCell: number | null = null;

      for (const cell of combo) {
        if (moves.includes(cell)) {
          ownedCount++;
        } else if (!occupied.has(cell)) {
          emptyCell = cell;
        }
      }

      if (ownedCount === 2 && emptyCell !== null) {
        return emptyCell;
      }
    }

    return null;
  }

  private getAvailableCells(occupied: ReadonlySet<number>): number[] {
    const available: number[] = [];
    for (let i = 0; i < GAME_CONFIG.CELL_COUNT; i++) {
      if (!occupied.has(i)) {
        available.push(i);
      }
    }
    return available;
  }

  private pickRandom(cells: readonly number[]): number {
    const index = Math.floor(Math.random() * cells.length);
    return cells[index];
  }
}
