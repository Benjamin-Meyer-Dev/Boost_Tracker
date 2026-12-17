# Boost Tracker

A scoreboard for our fantasy football league's boosts. It shows which managers still have their Insurance Policy, Shield, Steal and All In boosts, and how many are still in play.

![Boost tracker board](docs/screenshot.png)

- One row per manager, in alphabetical order, with a coin for each boost: **Ready** or **Used**.
- The big number counts the Insurance Policy, Shield and Steal boosts still in play. **All In is greyed out and not counted**, because it can't be played in the playoffs.
- **Edit board** lets you tap coins to mark them used, add or remove managers, and undo. Esc finishes editing and Ctrl+Z undoes.
- Changes are saved in the browser you make them in, along with the date the board was last updated.

Built with React 19, TypeScript and Vite.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm test` | Runs the unit tests once (`npm run test:watch` to keep them running) |
| `npm run lint` | Lints with oxlint |

The build uses relative paths, so `dist/` works from any folder or from GitHub Pages.

## Changing the starting board

The managers and the boosts they had used when the board was set up live in [`src/data/boosts.ts`](src/data/boosts.ts). A browser only uses that list until someone edits the board, after which it keeps its own saved copy. To start over in a browser, clear the site's data (or run `localStorage.removeItem('boost-tracker:v1')` in the dev tools console) and reload.

## How it's put together

```
src/
  App.tsx              Page layout, edit mode, messages and keyboard shortcuts
  data/boosts.ts       The four boosts and the starting board
  lib/board.ts         Pure board logic: toggle, add, remove, counts, validation
  lib/board.test.ts    Unit tests for the board logic
  lib/storage.ts       Saving and loading the board and undo history (localStorage)
  hooks/useBoard.ts    Reducer that applies changes, keeps undo history and saves
  components/
    Header.tsx         Title, last-updated date, total and Edit board button
    TickMarks.tsx      The chalk hash marks
    BoardTable.tsx     Column headers with counts, and the rows
    ManagerRow.tsx     A manager's name, boosts left and coins
    BoostSlot.tsx      One coin and its Ready / Used / Unused label
    EditDock.tsx       The editing bar: add manager, undo, done
    Icons.tsx          The boost and button icons
  index.css            All styles, plus the self-hosted Big Shoulders Display and Barlow fonts
```

The board logic in `lib/board.ts` has no React in it, so it's easy to test. Every change goes through the reducer in `useBoard`, which keeps the last 50 versions for undo and saves after each change.
