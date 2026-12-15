import { Spine } from "@pixi-spine/all-3.8";
import { Container, Rectangle, Sprite } from "pixi.js";
import { ASSET_KEYS } from "../config/assets.manifest";
import { GAME_CONFIG } from "../config/game.config";
import { AssetsManager } from "../managers/assets-manager";
import { SymbolKey, Turn, type ActiveTurn } from "../types/game.types";

export class TileCell extends Container {
  private readonly assetsManager = AssetsManager.getInstance();
  private spine: Spine | null = null;
  private highlightSprite: Sprite | null = null;

  constructor() {
    super();
    this.hitArea = new Rectangle(0, 0, GAME_CONFIG.TILE_SIZE, GAME_CONFIG.TILE_SIZE);
    this.interactive = true;
    this.cursor = "pointer";
  }

  setSymbol(actor: ActiveTurn): void {
    if (this.spine) return;

    const key = actor === Turn.Player ? SymbolKey.Cross : SymbolKey.Circle;
    const spineData = this.assetsManager.getSpineData(key);
    const spine = new Spine(spineData);

    spine.width = GAME_CONFIG.SPINE_SIZE;
    spine.height = GAME_CONFIG.SPINE_SIZE;
    spine.position.set(GAME_CONFIG.TILE_SIZE / 2, GAME_CONFIG.TILE_SIZE / 2);
    spine.state.setAnimation(0, GAME_CONFIG.SPINE_ANIMATIONS.DRAW, false);
    spine.state.timeScale = GAME_CONFIG.SPINE_DRAW_SPEED;

    this.spine = spine;
    this.interactive = false;
    this.cursor = "default";
    this.addChild(spine);
  }

  highlight(): void {
    if (this.highlightSprite) return;

    const texture = this.assetsManager.getTexture(ASSET_KEYS.HIGHLIGHT);
    const sprite = new Sprite(texture);
    sprite.width = GAME_CONFIG.TILE_SIZE;
    sprite.height = GAME_CONFIG.TILE_SIZE;

    this.highlightSprite = sprite;
    this.addChildAt(sprite, 0);
  }

  animateWin(): void {
    if (!this.spine) return;
    this.spine.state.setAnimation(0, GAME_CONFIG.SPINE_ANIMATIONS.WIN, true);
    this.spine.state.timeScale = GAME_CONFIG.SPINE_WIN_SPEED;
  }

  clear(): void {
    if (this.spine) {
      this.removeChild(this.spine);
      this.spine.destroy();
      this.spine = null;
    }

    if (this.highlightSprite) {
      this.removeChild(this.highlightSprite);
      this.highlightSprite.destroy();
      this.highlightSprite = null;
    }

    this.interactive = true;
    this.cursor = "pointer";
  }
}
