import { Container, Sprite } from "pixi.js";
import { ASSET_KEYS } from "../config/assets.manifest";
import { AssetsManager } from "../managers/assets-manager";

export class Background extends Container {
  private sprite: Sprite | null = null;

  init(): void {
    const texture = AssetsManager.getInstance().getTexture(ASSET_KEYS.BACKGROUND);
    this.sprite = new Sprite(texture);
    this.addChild(this.sprite);
  }

  resize(width: number, height: number): void {
    if (!this.sprite) return;
    this.sprite.width = width;
    this.sprite.height = height;
  }
}
