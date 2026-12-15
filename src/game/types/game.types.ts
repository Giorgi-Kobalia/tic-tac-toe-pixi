import type { IAddOptions } from "pixi.js";

export enum Turn {
  Player = "player",
  Computer = "computer",
  None = "none",
}

export type ActiveTurn = Turn.Player | Turn.Computer;

export enum Winner {
  Cross = "cross",
  Circle = "circle",
  Draw = "draw",
  None = "none",
}

export enum SymbolKey {
  Cross = "cross",
  Circle = "circle",
}

export type WinningCombo = readonly [number, number, number];

export interface GameStateSnapshot {
  readonly turn: Turn;
  readonly winner: Winner;
  readonly winningCombo: WinningCombo | null;
  readonly playerMoves: readonly number[];
  readonly computerMoves: readonly number[];
  readonly occupiedCells: readonly number[];
}

export interface MatchOutcome {
  readonly winner: Winner;
  readonly winningCombo: WinningCombo | null;
}

export interface AssetDefinition<K extends string = string> {
  readonly name: K;
  readonly url: string;
  readonly options?: IAddOptions;
}

export interface ResizableScene {
  resize(width: number, height: number): void;
}
