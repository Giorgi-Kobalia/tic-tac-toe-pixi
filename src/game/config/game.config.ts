import type { WinningCombo } from "../types/game.types";

export const GAME_CONFIG = {
  GRID_SIZE: 3,
  CELL_COUNT: 9,
  CENTER_CELL: 4,
  CORNER_CELLS: [0, 2, 6, 8] as const,
  BOARD_SIZE: 640,
  TILE_SIZE: 200,
  TILE_GAP: 20,
  SPINE_SIZE: 120,
  PLAYFIELD_FIT_SCALE: 0.6,
  PLAYFIELD_MIN_SCALE: 0.5,
  PLAYFIELD_MAX_SCALE: 1,
  BANNER_OFFSET_Y: -100,
  BANNER_FONT_SIZE: 48,
  BANNER_TINT: 0xffffff,
  COMPUTER_THINK_DELAY_MS: 800,
  TURN_UNLOCK_DELAY_MS: 700,
  WIN_CELEBRATION_DELAY_MS: 700,
  RESET_DELAY_MS: 2500,
  SPINE_DRAW_SPEED: 1,
  SPINE_WIN_SPEED: 1.5,
  SPINE_ANIMATIONS: {
    DRAW: "draw",
    WIN: "win",
  },
  BACKGROUND_COLOR: 0x0f1220,
} as const;

export const WINNING_COMBOS: readonly WinningCombo[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
