import { Container, type IDestroyOptions } from "pixi.js";
import { GAME_CONFIG, WINNING_COMBOS } from "../config/game.config";
import { Turn, Winner, type MatchOutcome } from "../types/game.types";
import { TileCell } from "../ui/tile-cell";
import { WinnerBanner } from "../ui/winner-banner";
import { ComputerOpponent } from "./computer-opponent";
import { GameState } from "./game-state";

export class GameController extends Container {
  private readonly state = new GameState(WINNING_COMBOS);
  private readonly opponent = new ComputerOpponent(WINNING_COMBOS);
  private readonly banner = new WinnerBanner();
  private readonly tiles: TileCell[] = [];
  private readonly pendingTimers = new Set<number>();

  init(): void {
    this.banner.init();
    this.addChild(this.banner);
    this.createGrid();
  }

  override destroy(options?: boolean | IDestroyOptions): void {
    this.clearTimers();
    super.destroy(options);
  }

  private createGrid(): void {
    const step = GAME_CONFIG.TILE_SIZE + GAME_CONFIG.TILE_GAP;

    for (let row = 0; row < GAME_CONFIG.GRID_SIZE; row++) {
      for (let col = 0; col < GAME_CONFIG.GRID_SIZE; col++) {
        const index = row * GAME_CONFIG.GRID_SIZE + col;
        const tile = new TileCell();

        tile.position.set(col * step, row * step);
        tile.on("pointertap", () => this.handlePlayerMove(index));

        this.tiles.push(tile);
        this.addChild(tile);
      }
    }
  }

  private handlePlayerMove(index: number): void {
    if (this.state.currentTurn !== Turn.Player) return;
    if (!this.state.recordMove(Turn.Player, index)) return;

    this.tiles[index].setSymbol(Turn.Player);
    this.state.toggleTurn();

    const outcome = this.state.evaluateOutcome();
    if (outcome.winner !== Winner.None) {
      this.finishRound(outcome);
      return;
    }

    this.schedule(() => this.handleComputerMove(), GAME_CONFIG.COMPUTER_THINK_DELAY_MS);
  }

  private handleComputerMove(): void {
    if (this.state.currentTurn !== Turn.Computer) return;

    const choice = this.opponent.chooseMove(this.state.snapshot);
    if (choice === null) return;

    this.state.recordMove(Turn.Computer, choice);
    this.tiles[choice].setSymbol(Turn.Computer);

    const outcome = this.state.evaluateOutcome();
    if (outcome.winner !== Winner.None) {
      this.finishRound(outcome);
      return;
    }

    this.schedule(() => this.state.toggleTurn(), GAME_CONFIG.TURN_UNLOCK_DELAY_MS);
  }

  private finishRound({ winner, winningCombo }: MatchOutcome): void {
    this.state.setTurn(Turn.None);

    this.schedule(() => {
      winningCombo?.forEach((index) => {
        const cell = this.tiles[index];
        cell.animateWin();
        cell.highlight();
      });

      this.banner.show(winner);
    }, GAME_CONFIG.WIN_CELEBRATION_DELAY_MS);

    this.schedule(() => this.resetRound(), GAME_CONFIG.RESET_DELAY_MS);
  }

  private resetRound(): void {
    this.clearTimers();
    this.state.reset();
    this.banner.hide();
    this.tiles.forEach((cell) => cell.clear());
  }

  private schedule(callback: () => void, delayMs: number): void {
    const id = window.setTimeout(() => {
      this.pendingTimers.delete(id);
      callback();
    }, delayMs);
    this.pendingTimers.add(id);
  }

  private clearTimers(): void {
    this.pendingTimers.forEach((id) => window.clearTimeout(id));
    this.pendingTimers.clear();
  }
}
