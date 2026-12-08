# RailSeat web: the Guided starter for P4 (module 6, week 9)

This folder is a `railseat/web/` folder with the set-up already done: a Vite, React and TypeScript app with React Router, TanStack Query, Zod, Tailwind, Vitest and Playwright installed and configured, the pages, the API's types and the hooks' signatures. All the logic that a task asks for is still yours. Each piece is marked `TODO(task NN)`, where NN is the task's number in module 6 (P4 RailSeat web).

It talks to your own RailSeat API from P3 (module 5). There is no sign-in yet: P5 adds it.

## What is included

| Path | What it gives you |
|---|---|
| `package.json`, `package-lock.json` | Every P4 package at a pinned version, and the scripts `dev`, `build`, `lint`, `preview`, `test` (`vitest run src`) and `e2e` (`playwright test`) |
| `vite.config.ts` | The React plugin, and port 5173 kept fixed (`strictPort`) for CORS |
| `src/main.tsx` | `<QueryClientProvider>` and `<BrowserRouter>` around `<App />` |
| `src/App.tsx` | Shows only the Search page. You add the header and the routes. |
| `src/routes/` | `Search`, `Results`, `SeatMap`, `MyBookings` and `NotFound`, each with an `<h1>`; `searchSchema.ts` (the shape only) and `searchSchema.test.ts` (six skipped cases) |
| `src/api/client.ts` | `BASE` (`VITE_API_URL`, or `http://localhost:3000`), `ApiError`, and the types `TrainResult`, `Seat`, `Booking` and `BookingIn`. `api()` is a TODO. |
| `src/api/queries.ts` | The signatures of `useTrainSearch`, `useSeats`, `useBookSeat`, `useBooking` and `useCancelBooking` |
| `src/pnrs.ts` | The signatures of `loadPnrs` and `savePnr` (key `railseat.pnrs`) |
| `src/index.css` | Plain, readable styles until Tailwind (task 15) |
| `playwright.config.ts` | Chromium only, one worker, a trace for each failure, `baseURL` from `WEB_URL`, and a `webServer` that runs `npm run dev` |
| `tests/e2e/booking.spec.ts` | `API` (from `API_URL`), the date helper to write, and the two tests, skipped |
| `.gitignore` | Keeps `node_modules/`, `dist/`, `*.local` and Playwright's output out of Git |

## Copy it in (task 9, step 2)

First run `git pull` in `~/mern-v3-kit`. Then, in Git Bash, in task 9's folder, after you copy your `railseat/` folder from P3:

```bash
cd railseat
cp -r ~/mern-v3-kit/starters/p04-railseat-web web
cd web
npm install
```

Copy the starter only once. From task 10 on, you copy your own `railseat/` folder forward with `tar`, as in P1, then run `npm install` in `railseat/api/` and `railseat/web/`:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```

## Run it

In `railseat/web/`:

```bash
npm run dev     # then open http://localhost:5173
npm run build   # checks the types, then builds into dist/
npm test        # 6 skipped until task 11
npm run lint    # oxlint
```

For task 16, install the test browser once with `npx playwright install chromium`, then run `npm run e2e`. Playwright starts the web app itself, so start the lab's MongoDB and your API first.

## Steps already done for you

- **Task 9:** step 1 is replaced by step 2 (this copy), `react-router` is installed, step 3 (`vite.config.ts`), step 4 (the five pages with an `<h1>`) and the `<BrowserRouter>` half of step 5. You declare the routes and the header in `App.tsx`.
- **Task 10:** the types and `ApiError` in `client.ts` (step 3's types, step 2's class), but not `api()` itself. The CORS fix (steps 7 and 8) goes in your own API's `src/app.ts`, not here.
- **Task 11:** step 1 (`zod`) and step 8 (Vitest and the `test` script).
- **Task 12:** step 1: TanStack Query is installed, and `<QueryClientProvider>` is in `main.tsx`.
- **Task 15:** the packages of step 1 are installed (`tailwindcss`, `@tailwindcss/vite`); you add the plugin to `vite.config.ts` and the `@import` yourself.
- **Task 16:** steps 1 to 3, except installing the browser: `@playwright/test`, the `e2e` script and `playwright.config.ts`. There is no example test to delete.

## TODO map

| Task | File | What you write |
|---|---|---|
| 9 | `src/App.tsx` | The header with two `<NavLink>`s, and the five routes |
| 9 | `src/routes/Results.tsx`, `SeatMap.tsx` | `useSearchParams`, the `<h1>`, the `Choose seats` link and `useParams` |
| 10 | `src/api/client.ts` | `api<T>()`, which throws an `ApiError` for an answer that is not 2xx |
| 10 | `src/routes/Results.tsx` | The first API call, when the page opens |
| 11 | `src/routes/searchSchema.ts`, `searchSchema.test.ts` | The schema's rules and its six test cases |
| 11 | `src/routes/Search.tsx`, `Results.tsx` | The form, and the check of the URL's values |
| 12 | `src/api/queries.ts` | `useTrainSearch` and `useSeats` |
| 12 | `src/routes/Results.tsx`, `SeatMap.tsx`, `src/index.css` | `TrainList`, and the seat grid with its coach buttons |
| 13 | `src/api/queries.ts`, `src/routes/SeatMap.tsx`, `src/pnrs.ts` | `useBookSeat` (optimistic, with the rollback), the booking form and its messages, `loadPnrs` and `savePnr` |
| 14 | `src/api/queries.ts`, `src/routes/MyBookings.tsx` | `useBooking`, `useCancelBooking` and the booking cards |
| 15 | `vite.config.ts`, `src/index.css` | The Tailwind plugin and `@import "tailwindcss";`, then the classes in every page |
| 16 | `tests/e2e/booking.spec.ts` | The date helper and the two tests |

Tasks 1 to 7 are learn cards and task 8 is the concept check. Task 17 is the wrap-up (`railseat/README.md` and `EXPLAIN.md`). None of them writes code here, so none has a TODO.

## What you still write yourself

- Every route, page and form, and the whole seat map.
- `api()`, every hook in `queries.ts` (keys, `staleTime`, the optimistic update and the invalidations), and the saved PNRs.
- The schema, its unit tests and the Playwright tests.
- The CORS change in your API, `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`.

Keep the UI contract's names exactly (`Search`, `My bookings`, `From`, `To`, `Date`, `Choose seats`, `Coach B1`, the seat labels, `Name`, `Age`, `Book`, `PNR`, `Cancel`): the tests find the page by them.

Delete each TODO comment when you finish it. This file is not your README; delete it when no TODO is left, if you like.
