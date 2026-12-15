import { SymbolKey, type AssetDefinition } from "../types/game.types";

export const ASSET_KEYS = {
  BACKGROUND: "background",
  HIGHLIGHT: "highlight",
  PLAYFIELD: "playfield",
  DARK_FONT: "darkFont",
  LIGHT_FONT: "lightFont",
  CIRCLE: SymbolKey.Circle,
  CROSS: SymbolKey.Cross,
} as const;

export type AssetKey = (typeof ASSET_KEYS)[keyof typeof ASSET_KEYS];

export const ASSETS_MANIFEST: readonly AssetDefinition<AssetKey>[] = [
  { name: ASSET_KEYS.BACKGROUND, url: "./images/bg.png" },
  { name: ASSET_KEYS.HIGHLIGHT, url: "./images/win_highlight.png" },
  { name: ASSET_KEYS.PLAYFIELD, url: "./images/playfield.png" },
  { name: ASSET_KEYS.DARK_FONT, url: "./fonts/darkFont.fnt" },
  { name: ASSET_KEYS.LIGHT_FONT, url: "./fonts/lightFont.fnt" },
  { name: ASSET_KEYS.CIRCLE, url: "./spine/circle.json" },
  { name: ASSET_KEYS.CROSS, url: "./spine/cross.json" },
];
