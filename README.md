# Tic-Tac-Toe Pixi

Classic Tic-Tac-Toe built with [Pixi.js](https://pixijs.com/) v6, [Spine](https://esotericsoftware.com/) skeletal animations, TypeScript, and Vite.

**Live Demo:** https://giorgi-kobalia.github.io/tic-tac-toe-pixi/

## Features

- **Tactical Computer Opponent**: Evaluates winning moves first, then blocks player threats, then prioritizes the center cell, open corners, and remaining edges (`ComputerOpponent`).
- **Spine Animations**: Animated `cross` and `circle` symbols with `draw` and looping `win` states powered by `@pixi-spine/all-3.8`.
- **Win Highlighting & Status Banner**: Highlights winning combinations and displays bitmap-font result banners for Crosses, Circles, and Draw outcomes before automatically starting the next round.
- **Responsive Scaling**: Full-viewport background and centered playfield that automatically scale to any screen size.
- **Typed Asset Loading**: Manifest-driven singleton `AssetsManager` built on Pixi.js v6 `Loader` with Promise-based loading and typed texture/skeleton accessors.

## Tech Stack

- [Pixi.js 6.5.10](https://pixijs.com/) — 2D WebGL rendering
- [@pixi-spine/all-3.8](https://github.com/pixijs/spine) — Spine 3.8 runtime & loader integration
- [TypeScript 5](https://www.typescriptlang.org/) — strict static typing
- [Vite 5](https://vitejs.dev/) — dev server and production bundler

## Getting Started

Requires [Node.js](https://nodejs.org/) 18+.

```bash
npm install
npm run dev
```

### Available Scripts

| Command             | Description                                                       |
| ------------------- | ----------------------------------------------------------------- |
| `npm run dev`       | Start the local Vite development server (`http://localhost:3000`) |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`)                     |
| `npm run build`     | Type-check and build the production bundle into `dist/`           |
| `npm run preview`   | Preview the production build locally                              |

## Project Structure

```text
public/
├── fonts/                        # Bitmap fonts (.fnt + .png)
├── images/                       # Background, playfield, and win highlight sprites
└── spine/                        # Spine 3.8 skeletons and atlases for cross and circle

src/
├── main.ts                       # Application bootstrap
└── game/
    ├── app.ts                    # Pixi Application lifecycle and resize coordination
    ├── stage.ts                  # Root scene container and asset initialization
    ├── config/
    │   ├── assets.manifest.ts    # Typed asset keys and manifest definitions
    │   └── game.config.ts        # Board layout, timing constants, and winning combos
    ├── core/
    │   ├── computer-opponent.ts  # Computer move selection strategy
    │   ├── game-controller.ts    # Turn flow, scheduled transitions, and round lifecycle
    │   └── game-state.ts         # Encapsulated match state and win/draw evaluation
    ├── managers/
    │   └── assets-manager.ts     # Singleton Pixi Loader wrapper with typed getters
    ├── types/
    │   └── game.types.ts         # Shared enums, state snapshots, and interfaces
    └── ui/
        ├── background.ts         # Viewport-filling background sprite
        ├── playfield.ts          # Responsive centered board container
        ├── tile-cell.ts          # Interactive board cell with Spine symbol and highlight
        └── winner-banner.ts      # BitmapText round outcome banner
```

## Architecture Overview

1. **Bootstrap (`main.ts`, `app.ts`)**: `App` creates the Pixi `Application`, mounts the canvas into `#app`, and routes window resize events to the active scene.
2. **Scene Setup (`stage.ts`, `managers/assets-manager.ts`)**: `TicTacToeStage` loads all assets from `ASSETS_MANIFEST` via `AssetsManager`, initializes the background, playfield, and `GameController`, and applies responsive layout dimensions.
3. **Domain Logic (`core/game-state.ts`, `core/computer-opponent.ts`)**: Pure TypeScript modules decoupled from Pixi.js, responsible for board state transitions, outcome evaluation, and computer move calculation using zero-based cell indices (`0`–`8`).
4. **Orchestration & UI (`core/game-controller.ts`, `ui/*`)**: `GameController` manages player input, computer turns, win animations, banner display, managed timers, and clean resource disposal between rounds.

## Deployment

GitHub Actions (`.github/workflows/static.yml`) automatically installs dependencies with `npm ci`, builds the project with `npm run build`, and deploys `dist/` to GitHub Pages on every push to `main`.
