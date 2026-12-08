# Match Centre Guided starter (P2, module 4, week 7)

This folder is a ready-made `matchcentre/` project for the Guided level of P2.
It does the set-up for you: the Vite project, the test runner, the file
layout, and the typed signature of every function and component the briefs
ask for. It gives you no answers. Each stub throws
`new Error('TODO(task NN): ...')`, and you write it in task NN of module 4
(P2 Match Centre).

## What is included

- The Vite React TypeScript project that `## Create it yourself` in
  `README.md` makes (React 19, Vite 8, TypeScript 7, oxlint), without the
  start page's images, `App.css` and `public/`. `package-lock.json` pins
  every version. Recharts is not included: task 13 installs it.
- Vitest and the `test` script, so `npm test` works now.
  `src/score.test.ts` holds four `it.todo` stubs for the tests you write in
  tasks 10 and 13, and `tests/` holds the starter checks (see below).
- `mockup.html`: its head is ready (viewport tag and the link to
  `mockup.css`). The body is yours. `mockup.css` is empty.
- `src/index.css`: empty; task 11 fills it from `mockup.css`.
- `src/types.ts`: `Ball`, `Innings`, `MatchState` and `MatchMeta` are empty,
  because typing the real feed is task 10. `BattingRow` and `BowlingRow`
  (task 11) and `RunRatePoint` (task 13) are given.
- `src/score.ts`, `src/api.ts` and `src/components/*.tsx`: stubs with typed
  parameters and props. `src/api.ts` has `FEED`, the feed's address.
- `src/App.tsx`: a placeholder page, so that `npm run dev` works at once.

Not included, because they are yours: `src/sample.ts` and
`src/live-sample.json` (task 10), `.env.local` (task 12, only if you need
it), and `docs/` and your own `README.md` (task 16).

## Copy it in (task 9, step 2)

You need the Node.js version in the kit's `VERSIONS.md`. Run `git pull` in
`~/mern-v3-kit`. Then, in Git Bash, in task 9's folder:

```bash
cp -r ~/mern-v3-kit/starters/p02-matchcentre matchcentre
cd matchcentre
npm install
npm run dev
```

At `http://localhost:5173` you see the starter's placeholder page, not the
Vite start page. Then go on with step 4: `mockup.html` exists and its head
is ready (steps 4 and 5), so you start with its body in step 6. Open it from
disk with Ctrl+O, as step 12 says.

Copy the starter only once, in task 9. From task 10 on, you copy your own
`matchcentre/` folder forward, as each brief says:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - matchcentre | tar -xf -
```

## Run it

```bash
npm run dev     # the app at http://localhost:5173
npm run build   # the type check (tsc -b), then the production build
npm test        # skipped checks and 4 todo, until you write tests
npx tsc -p tsconfig.app.json --noEmit   # task 10's type check: no output
```

In task 9, `npm install -D vitest` and the `test` script are done already.

## The starter checks

- `tests/score-checks.test.ts`: `battingCard`, `bowlingCard` and
  `describeBall` (task 11); `runRatePoints` (task 13).
- `tests/tables-checks.test.ts`: `BattingTable` and `BowlingTable` (task 11).
- `tests/api-checks.test.ts`: `fetchLive` and `fetchMeta`, with `FEED` and
  the `signal` (task 12).

When you finish a task, delete `.skip` from its group and run `npm test`.
The checks use a made-up innings in the feed's format and test only figures
that every fair way of counting agrees on. They are not part of your tasks:
the tests in `src/score.test.ts` are yours. `npm run build` does not
type-check `tests/`, so a check never breaks your build.

## Three settings to know

- `tsconfig.app.json` sets `noUnusedParameters` to `false`, and
  `.oxlintrc.json` gives `no-unused-vars` the option `"args": "none"`,
  because the stubs do not read their parameters yet. An unused import or
  variable is still reported. When every TODO is done, you may set both back
  to the new Vite project's settings.
- `index.html` has `<link rel="icon" href="data:," />`. There is no icon
  file, and this stops the browser asking for `/favicon.ico`.

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 9 | `mockup.html`, `mockup.css` | the static page with two sections, and its phone-first layout |
| 10 | `src/types.ts`, `src/score.ts`, `src/score.test.ts` | the four feed types, `src/sample.ts` and the saved sample; `inningsRuns`, `inningsWickets`, `oversText` and their tests |
| 11 | `src/index.css`, `src/score.ts`, `src/components/` (four files), `src/App.tsx` | the styles from `mockup.css`; `battingCard`, `bowlingCard`, `describeBall`; `Scorecard`, `BattingTable`, `BowlingTable`, `Commentary`; the page in JSX |
| 12 | `src/api.ts`, `src/App.tsx` | `fetchLive`, `fetchMeta`; polling every 2 seconds, with a clean-up that aborts and clears |
| 13 | `src/score.ts`, `src/score.test.ts`, `src/components/RunRateChart.tsx`, `src/App.tsx` | `runRatePoints` and its test; the chart; the Run rate section |
| 14 | `src/App.tsx`, `src/index.css` | the loading, error and empty states; the busy flag; the accessibility fixes |
| 15 | `vite.config.ts`, `index.html`, `src/App.tsx` | the `base` for GitHub Pages; the title and description; the Cricsheet footer |

Tasks 1 to 7 are learn cards and task 8 is the concept check: none of them
uses the starter. Task 16, the wrap-up, has no TODO: you write `README.md`
(in place of this one) and `EXPLAIN.md`, not code.

To see what is left, search the folder for `TODO` with Ctrl+Shift+F in
VS Code. Delete each TODO comment when you have done it.

## What you still write yourself

Everything a task asks for: the mock-up's HTML and CSS; the four feed types,
`src/sample.ts`, your saved sample and your tests; every function body in
`score.ts` and `api.ts`; every component, its state and effects, the chart
and the three states; the GitHub Pages set-up, `evidence.md`, `AI_LOG.md`
and the wrap-up files.
