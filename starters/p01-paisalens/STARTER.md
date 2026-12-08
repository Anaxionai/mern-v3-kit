# PaisaLens Guided starter (P1, module 3, weeks 5 and 6)

This folder is a ready-made `paisalens/` project for the Guided level of P1.
It does the set-up for you: the npm project, TypeScript, Vitest, ESLint,
Prettier, and the name and signature of every function the briefs ask for.
It gives you no answers. Each function body throws
`new Error("TODO(task NN): ...")`, and you write it in task NN of module 3
(P1 PaisaLens).

## What is included

- `package.json`: the npm project `paisalens` with `"type": "module"`, and
  the scripts `start`, `test`, `lint`, `format`, `format:check` and
  `typecheck` (`tsc --noEmit`). `package-lock.json` pins every version.
- Packages: `csv-parse` (task 7), `csv-stringify` (task 16) and `commander`
  (task 23); for development, `typescript` 6.0, `@types/node`, `vitest`,
  `eslint`, `@eslint/js`, `typescript-eslint` and `prettier`.
- `tsconfig.json`: the settings that make `npx tsc` check your code the way
  Node runs it (type stripping: no `enum`, imports end in `.ts`).
- `eslint.config.js`, `.prettierignore` and `.gitignore` (which keeps
  `node_modules/` out of Git).
- `src/`: `load.ts`, `report.ts`, `clean.ts`, `categorise.ts`, `models.ts`,
  `recurring.ts`, `errors.ts`, `commands.ts` and `cli.ts`. Each stub has a
  comment that says what it must do.
- `tests/starter-checks.test.ts`: three ready-made checks (see below).

Not included, because they are yours: `data/statement.csv` (task 7),
`rules.json` (task 9), your test files (tasks 11 to 25),
`tests/data/mini_statement.csv` and `tests/fixtures.ts` (task 24), the
workflow files (task 27), and `README.md` (task 28).

## Copy it in (task 7, step 1)

First run `git pull` in `~/mern-v3-kit`, as task 7 says. Then, in Git Bash,
in task 7's folder:

```bash
cp -r ~/mern-v3-kit/starters/p01-paisalens paisalens
cd paisalens
npm install
```

Steps 2 and 3 of task 7 (installing packages, copying `tsconfig.json`) are
done already. If you run them, nothing changes. Go on with step 4.

Copy the starter only once, in task 7. From task 8 on, you copy your own
`paisalens/` folder forward, without `node_modules/`, with the `tar`
one-liner that task 8 teaches. In the new task's folder:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - paisalens | tar -xf -
cd paisalens
npm install
```

## Run it

```bash
node src/cli.ts     # PaisaLens is ready. Write your summary here in task 7.
npm test            # 3 skipped
npx tsc             # prints nothing: no type errors
npm run lint        # no problems
```

## The starter checks

`tests/starter-checks.test.ts` checks the results of `rupees` (task 8),
`parseDate` (task 15) and `isMonthly` (task 22). Each check is skipped until
its task. When you finish that task, change its `test.skip` to `test` and run
`npm test`. They do not count as your tests: the tests each task asks for are
yours.

## Your TODOs

| Task | Files                                                | What you write                                                                                                                     |
| ---- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 7    | `load.ts`, `cli.ts`                                  | `toPaise`, `isBroken`, `readStatement`; the summary in `cli.ts`                                                                    |
| 8    | `report.ts`, `clean.ts`, `load.ts`, `cli.ts`         | `monthOf`, `monthlyTotals`, `byMerchant`, `rupees`; a first `cleanMerchant`; the merchant on each row, repeats skipped             |
| 9    | `categorise.ts`, `report.ts`, `load.ts`, `cli.ts`    | `loadRules`, `categorise`, `byCategory`; `Promise.all`; the category totals                                                        |
| 10   | `report.ts`, `cli.ts`                                | `renderReport`; `data/report.txt`                                                                                                  |
| 15   | `models.ts`, `load.ts`, `report.ts`, `categorise.ts` | `TxKind`, `TransactionData`, `Transaction`; `parseDate`, `parseRow`; a bad date in `isBroken`; delete `StatementRow` and `monthOf` |
| 16   | `errors.ts`, `load.ts`, `cli.ts`                     | `BadRow`, `ErrorReport`; `readStatement(path, report)`; delete `isBroken`                                                          |
| 21   | `clean.ts`                                           | `cleanMerchant` with regular expressions, `ALIASES`                                                                                |
| 22   | `models.ts`, `recurring.ts`, `cli.ts`                | the `Subscription` fields, `isMonthly`, `findRecurring`                                                                            |
| 23   | `commands.ts`, `cli.ts`                              | `loadAll`, the three commands; `cli.ts` only runs the program                                                                      |
| 25   | `report.ts`, `commands.ts`                           | `bar`, `barChart`; `report --bars`                                                                                                 |

Tasks 1 to 4, 12 to 14 and 17 to 19 are learn cards, tasks 5 and 20 are
concept checks and task 6 is practice: none of them uses the starter.

- Tasks 11 and 24 have no TODO: they ask only for your own tests (Vitest
  is installed already). Task 24 adds `tests/fixtures.ts` and
  `tests/data/mini_statement.csv`.
- Task 26 is a learn card. Task 27 has no TODO: ESLint, Prettier, their
  scripts, `eslint.config.js` and `.prettierignore` are set up already. You
  run them, fix what they find, and write the GitHub Actions workflow
  yourself. `eslint.config.js` allows unused function parameters, because
  the stubs have them; an unused import, as in task 27's deliberate error,
  is still an error.
- Task 28, the wrap-up, has no TODO: you write `README.md` and `EXPLAIN.md`.

To see what is left, search the folder for `TODO` with Ctrl+Shift+F in
VS Code. Delete each TODO comment when you have done it.

## What you still write yourself

Everything a task asks for:

- every function body, and the code in `cli.ts`;
- `TxKind`, the fields of `TransactionData`, `Transaction` and
  `Subscription`, and the `BadRow` class;
- the commander commands and their options;
- every test and fixture, and the small test statement;
- your rules, `NOTES.md`, `AI_LOG.md`, `evidence.md` and the wrap-up files.

The starter checks test only three results. They never replace your tests.
