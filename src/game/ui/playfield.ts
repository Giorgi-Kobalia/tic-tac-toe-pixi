import { Container, Sprite } from "pixi.js";
import { ASSET_KEYS } from "../config/assets.manifest";
import { GAME_CONFIG } from "../config/game.config";
import { AssetsManager } from "../managers/assets-manager";

export class Playfield extends Container {
  init(): void {
    const texture = AssetsManager.getInstance().getTexture(ASSET_KEYS.PLAYFIELD);
    this.addChild(new Sprite(texture));
    this.pivot.set(GAME_CONFIG.BOARD_SIZE / 2);
  }

  resize(width: number, height: number): void {
    const fitScale =
      Math.min(width / GAME_CONFIG.BOARD_SIZE, height / GAME_CONFIG.BOARD_SIZE) *
      GAME_CONFIG.PLAYFIELD_FIT_SCALE;
    const scale = Math.min(
      Math.max(fitScale, GAME_CONFIG.PLAYFIELD_MIN_SCALE),
      GAME_CONFIG.PLAYFIELD_MAX_SCALE
    );

    this.scale.set(scale);
    this.position.set(width / 2, height / 2);
  }
}
