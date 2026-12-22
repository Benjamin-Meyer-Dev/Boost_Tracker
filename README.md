# Boost Tracker

A scoreboard for our fantasy football league's boosts. It shows which managers still have their Insurance Policy, Shield, Steal and All In boosts, and how many are still in play.

![Boost tracker board](docs/screenshot.png)

- One row per manager, in alphabetical order, with a coin for each boost: **Ready** or **Used**.
- The big number counts the Insurance Policy, Shield and Steal boosts still in play. **All In is greyed out and not counted**, because it can't be played in the playoffs.
- The page is read-only. The board, and the date it was last updated, come from [`src/data/boosts.ts`](src/data/boosts.ts).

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

## Updating the board

The board can't be changed from the page. To mark a boost used, or to add or remove a manager, edit `MANAGERS` in [`src/data/boosts.ts`](src/data/boosts.ts), set `UPDATED` to today's date, and push to `main`. The deploy workflow runs the tests and publishes the new board.

## How it's put together

```
src/
  App.tsx              Page layout
  data/boosts.ts       The four boosts, the managers, their handles and the boosts they've used
  lib/board.ts         Pure board logic: builds the board and counts boosts left
  lib/board.test.ts    Unit tests for the board logic
  components/
    Header.tsx         Title, last-updated date and total
    TickMarks.tsx      The chalk hash marks
    BoardTable.tsx     Column headers with counts, and the rows
    ManagerRow.tsx     A manager's name, handle, boosts left and coins
    BoostSlot.tsx      One coin and its Ready / Used / Unused label
    Icons.tsx          The boost icons
  index.css            All styles, plus the self-hosted Big Shoulders Display and Barlow fonts
```

The board logic in `lib/board.ts` has no React in it, so it's easy to test. Nothing is saved in the browser: every visitor sees the board in `data/boosts.ts`.
