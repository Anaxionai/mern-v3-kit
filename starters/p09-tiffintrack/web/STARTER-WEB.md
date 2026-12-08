# TiffinTrack web app: the Guided starter's React part (P9, tasks 18 and 19)

`web/` is a Vite React TypeScript app, made with
`npm create vite@latest web -- --template react-ts --no-interactive`, with
Leaflet 1.9.4, its types and Vitest added. It came in with the rest of the
starter in task 8; you use it from task 18.

## What is included

- `package.json` and `package-lock.json`: React, `leaflet` 1.9.4 (pinned:
  Leaflet 2 is a beta with another API), `@types/leaflet`, Vitest and the
  template's TypeScript 7 and `oxlint`. Scripts `dev`, `build`, `lint`,
  `preview` and `test` (`vitest run`). There is no `e2e` script: TiffinTrack
  has no Playwright test in Core.
- `src/config.ts`: `WS_URL`, the app's only server address
  (`VITE_WS_URL` overrides `ws://localhost:3001`).
- `src/RiderMap.tsx`, `src/OrderTracker.tsx`, `src/timeline.ts` and
  `src/timeline.test.ts`: stubs with comments, and `src/App.tsx`, `main.tsx`.

## Task 18

Step 1 is done: skip `npm create vite` and the installs. In `tiffintrack/web/`:

```bash
npm install
npm test        # 3 todo
npm run build   # passes: the stubs type-check
npm run dev     # http://localhost:5173 (the map stays empty until you write it)
```

Step 6 (`src/config.ts`) is done. Write `RiderMap` (steps 2 to 5 and 7 to 9).
`App.tsx` shows it already.

## Task 19

Step 3's `npm install -D vitest` and `test` script are done. Write `LABELS`
and `applyStatus` in `src/timeline.ts`, the three tests in
`src/timeline.test.ts` (change each `test.todo` to a test), `OrderTracker`, and
the `?order=` switch in `App.tsx`.

## Your TODOs

| Task | File | What you write |
| ---- | ---- | -------------- |
| 18 | `src/RiderMap.tsx` | the map, the tile layer and your comment on the tile policy, one marker per rider, the status line |
| 19 | `src/timeline.ts`, `src/timeline.test.ts` | `LABELS`, `applyStatus`, three tests |
| 19 | `src/OrderTracker.tsx`, `src/App.tsx` | the live order page, the `?order=` switch |

The app imports `../../ws/src/client.ts`, your own socket client from task
10, from outside `web/`: Vite allows it, and `npm run build` checks it.
From task 19 on, run `npm install` in `tiffintrack/web/` too after each copy-forward.
