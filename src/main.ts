import { App } from "./game/app";
import { TicTacToeStage } from "./game/stage";

const container = document.getElementById("app");
if (!container) {
  throw new Error('Root element "#app" was not found.');
}

const stage = new TicTacToeStage();
new App(container, stage);
void stage.start();
