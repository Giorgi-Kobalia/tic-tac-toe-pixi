import { GAME_CONFIG, WINNING_COMBOS } from "../config/game.config";
import {
  Turn,
  Winner,
  type ActiveTurn,
  type GameStateSnapshot,
  type MatchOutcome,
  type WinningCombo,
} from "../types/game.types";

export class GameState {
  private turn: Turn = Turn.Player;
  private winner: Winner = Winner.None;
  private winningCombo: WinningCombo | null = null;
  private playerMoves: number[] = [];
  private computerMoves: number[] = [];
  private occupiedCells = new Set<number>();

  constructor(private readonly winningCombos: readonly WinningCombo[] = WINNING_COMBOS) {}

  get snapshot(): GameStateSnapshot {
    return {
      turn: this.turn,
      winner: this.winner,
      winningCombo: this.winningCombo,
      playerMoves: [...this.playerMoves],
      computerMoves: [...this.computerMoves],
      occupiedCells: [...this.occupiedCells],
    };
  }

  get currentTurn(): Turn {
    return this.turn;
  }

  reset(): void {
    this.turn = Turn.Player;
    this.winner = Winner.None;
    this.winningCombo = null;
    this.playerMoves = [];
    this.computerMoves = [];
    this.occupiedCells.clear();
  }

  isCellAvailable(index: number): boolean {
    return index >= 0 && index < GAME_CONFIG.CELL_COUNT && !this.occupiedCells.has(index);
  }

  recordMove(actor: ActiveTurn, cellIndex: number): boolean {
    if (!this.isCellAvailable(cellIndex)) {
      return false;
    }

    if (actor === Turn.Player) {
      this.playerMoves.push(cellIndex);
    } else {
      this.computerMoves.push(cellIndex);
    }

    this.occupiedCells.add(cellIndex);
    return true;
  }

  setTurn(turn: Turn): void {
    this.turn = turn;
  }

  toggleTurn(): void {
    if (this.turn === Turn.None) return;
    this.turn = this.turn === Turn.Player ? Turn.Computer : Turn.Player;
  }

  evaluateOutcome(): MatchOutcome {
    for (const combo of this.winningCombos) {
      if (combo.every((cell) => this.playerMoves.includes(cell))) {
        this.winner = Winner.Cross;
        this.winningCombo = combo;
        return { winner: this.winner, winningCombo: this.winningCombo };
      }

      if (combo.every((cell) => this.computerMoves.includes(cell))) {
        this.winner = Winner.Circle;
        this.winningCombo = combo;
        return { winner: this.winner, winningCombo: this.winningCombo };
      }
    }

    if (this.occupiedCells.size >= GAME_CONFIG.CELL_COUNT) {
      this.winner = Winner.Draw;
      this.winningCombo = null;
      return { winner: this.winner, winningCombo: null };
    }

    return { winner: Winner.None, winningCombo: null };
  }
}
