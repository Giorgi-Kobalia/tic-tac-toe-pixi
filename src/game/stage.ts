import { Container, type IDestroyOptions } from "pixi.js";
import { ASSETS_MANIFEST } from "./config/assets.manifest";
import { GameController } from "./core/game-controller";
import { AssetsManager } from "./managers/assets-manager";
import type { ResizableScene } from "./types/game.types";
import { Background } from "./ui/background";
import { Playfield } from "./ui/playfield";

export class TicTacToeStage extends Container implements ResizableScene {
  private readonly root = new Container();
  private readonly background = new Background();
  private readonly playfield = new Playfield();
  private readonly gameController = new GameController();
  private readonly assetsManager = AssetsManager.getInstance();
  private viewportWidth = window.innerWidth;
  private viewportHeight = window.innerHeight;
  private initialized = false;
  private disposed = false;

  async start(): Promise<void> {
    await this.assetsManager.loadManifest(ASSETS_MANIFEST);
    if (this.disposed) return;

    this.background.init();
    this.addChild(this.background);
    this.addChild(this.root);

    this.playfield.init();
    this.root.addChild(this.playfield);

    this.gameController.init();
    this.playfield.addChild(this.gameController);

    this.initialized = true;
    this.resize(this.viewportWidth, this.viewportHeight);
  }

  resize(width: number, height: number): void {
    this.viewportWidth = width;
    this.viewportHeight = height;

    if (!this.initialized) return;

    this.background.resize(width, height);
    this.playfield.resize(width, height);
  }

  override destroy(options?: boolean | IDestroyOptions): void {
    this.disposed = true;
    super.destroy(options);
  }
}
