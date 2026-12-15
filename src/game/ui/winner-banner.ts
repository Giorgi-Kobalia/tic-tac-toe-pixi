import { BitmapText, Container } from "pixi.js";
import { ASSET_KEYS } from "../config/assets.manifest";
import { GAME_CONFIG } from "../config/game.config";
import { Winner } from "../types/game.types";

const WINNER_MESSAGES: Record<Exclude<Winner, Winner.None>, { text: string; fontName: string }> = {
  [Winner.Cross]: { text: "Crosses Win!", fontName: ASSET_KEYS.DARK_FONT },
  [Winner.Circle]: { text: "Circles Win!", fontName: ASSET_KEYS.LIGHT_FONT },
  [Winner.Draw]: { text: "It's a Draw!", fontName: ASSET_KEYS.DARK_FONT },
};

export class WinnerBanner extends Container {
  private label: BitmapText | null = null;

  init(): void {
    this.label = new BitmapText("", {
      fontName: ASSET_KEYS.DARK_FONT,
      fontSize: GAME_CONFIG.BANNER_FONT_SIZE,
      tint: GAME_CONFIG.BANNER_TINT,
    });

    this.label.anchor.set(0.5);
    this.addChild(this.label);

    this.position.set(GAME_CONFIG.BOARD_SIZE / 2, GAME_CONFIG.BANNER_OFFSET_Y);
    this.visible = false;
  }

  show(winner: Winner): void {
    if (!this.label) return;

    if (winner === Winner.None) {
      this.hide();
      return;
    }

    const config = WINNER_MESSAGES[winner];
    this.label.text = config.text;
    this.label.fontName = config.fontName;
    this.visible = true;
  }

  hide(): void {
    if (!this.label) return;
    this.label.text = "";
    this.visible = false;
  }
}
