import { Application, type DisplayObject } from "pixi.js";
import { GAME_CONFIG } from "./config/game.config";
import type { ResizableScene } from "./types/game.types";

export class App {
  private readonly pixiApp: Application;
  private readonly scene: DisplayObject & Partial<ResizableScene>;
  private readonly handleResize = (): void => {
    this.pixiApp.resize();
    this.scene.resize?.(this.pixiApp.screen.width, this.pixiApp.screen.height);
  };

  constructor(container: HTMLElement, scene: DisplayObject & Partial<ResizableScene>) {
    this.scene = scene;
    this.pixiApp = new Application({
      resizeTo: window,
      backgroundColor: GAME_CONFIG.BACKGROUND_COLOR,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });

    container.appendChild(this.pixiApp.view);
    this.pixiApp.stage.addChild(this.scene);

    window.addEventListener("resize", this.handleResize);
    this.handleResize();
  }

  get app(): Application {
    return this.pixiApp;
  }

  destroy(): void {
    window.removeEventListener("resize", this.handleResize);
    this.pixiApp.destroy(true, { children: true });
  }
}
