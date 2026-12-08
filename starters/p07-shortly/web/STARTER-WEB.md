# Shortly analytics page: the web part of the P7 starter (React)

`web/` is the Vite React TypeScript app that task 25 makes, with the set-up done. You write the
page, the two fetches and `fillDays`.

## What is included
- The app as `npm create vite@latest web -- --template react-ts --no-interactive` makes it,
  without the demo page, images and icons.
- `@tanstack/react-query` installed and its `QueryClientProvider` in `src/main.tsx`.
- Vitest and Playwright installed; scripts `dev`, `build`, `lint`, `test` (`vitest run src`) and
  `e2e` (`playwright test`); `playwright.config.ts` as in RailSeat web (P4). P11 writes the
  first Playwright test in `tests/e2e/`.
- `.env.example` with `VITE_API_URL=http://localhost:8080` (the stack's API).
- Stubs: `src/App.tsx`, `src/api.ts` (`fetchTop`, `fetchStats`, with the answer types),
  `src/days.ts` (`fillDays`), and `src/days.test.ts` (three `it.todo`).

## Use it (task 25)
Skip step 4 of task 25 and the `npm create` part of step 5. In `shortly/web/`:
```bash
npm install
cp .env.example .env
npm test            # 3 todo until you write them
npm run dev         # http://localhost:5173, with the stack running
```
`npm test` runs `vitest run src`, so Vitest never picks up the Playwright tests in `tests/e2e/`.

## Your TODOs (task 25)
| File | What you write |
|---|---|
| `src/api.ts` | `fetchTop`, `fetchStats` |
| `src/days.ts`, `src/days.test.ts` | `fillDays` and its three tests |
| `src/App.tsx` | `Top links` with the table, the `Short code` form, the bars and the `Clicks per day` caption |

Keep the UI contract's words exactly: heading `Top links`; headers `Code`, `Target`, `Clicks`;
the input labelled `Short code`; the button `Show clicks`; a visible caption starting
`Clicks per day`. P11's Playwright test finds them with `getByRole`, `getByLabel` and `getByText`.
