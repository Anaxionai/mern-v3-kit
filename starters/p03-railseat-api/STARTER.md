# RailSeat API: the Guided starter for P3 (module 5, weeks 8 and 9)

This folder is a ready-made `railseat/` product folder for the Guided level of P3. It does the set-up for you: the npm project in `api/`, TypeScript, the Express app and server, the Mongoose connection, Vitest with an in-memory MongoDB replica set, ESLint, Prettier, and the name and signature of every function and route the briefs ask for. It gives you no answers: each one throws `new Error("TODO(task NN): ...")`, and you write it in task NN of module 5 (P3 RailSeat API).

## What is included

- `docs/model.md`: the headings of your data model (task 8).
- `api/package.json`: `"type": "module"`, the scripts `dev`, `start` and `seed` (each loads `.env` with `--env-file-if-exists`), `test`, `typecheck`, `lint`, `format` and `format:check`, and every package P3 needs: `express`, `mongoose`, `zod`, `csv-parse`; for development `typescript` 6.0, `@types/node`, `@types/express`, `vitest`, `supertest`, `@types/supertest`, `mongodb-memory-server`, ESLint and Prettier. `package-lock.json` pins them.
- `api/tsconfig.json`, `eslint.config.js`, `.prettierignore`, `.gitignore`, `.env.example` and `vitest.config.ts`.
- `api/src/`: `db.ts` and `server.ts` (ready), `app.ts` (ready, with a stub error handler), `errors.ts`, `schemas.ts`, `models/` (station, train, journey, booking), `routes/` (trains, bookings) and `services/booking.ts`.
- `api/seed/loadSeed.ts`, `api/queries/search.mongodb.js` and `api/openapi.yaml` (its first lines only).
- `api/tests/`: `setup.ts` (ready: starts `MongoMemoryReplSet`, connects Mongoose, empties the database before each test), and `doubleBooking.test.ts` and `bookings.test.ts` as `test.todo` plans.

## Copy it in (task 8)

First run `git pull` in `~/mern-v3-kit`. Then, in Git Bash, in task 8's folder:

```bash
cp -r ~/mern-v3-kit/starters/p03-railseat-api railseat
cd railseat/api
npm install
```

Copy the starter only once. From task 9 on, you copy your own `railseat/` folder forward with `tar`, as in P1, without `node_modules/`, then run `npm install` in `railseat/api/`:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```

## Run it

In `railseat/api/`, after `cp .env.example .env`:

```bash
npm run dev          # needs the lab's MongoDB: RailSeat API on http://localhost:3000
curl http://localhost:3000/health    # {"status":"ok"}
npm test             # 3 todo
npm run typecheck    # prints nothing after the command line
npm run lint         # no problems
```

Every other route answers 500 with its TODO message until you write it.

**The first `npm test` downloads MongoDB for the tests once (about 810 MB)**, so run it on a good connection. npm 11 skips `mongodb-memory-server`'s install script and prints an `install-scripts` warning: that is harmless. The download then happens in the first test run, which can take several minutes; if `npm test` stops with a time-out, run it again. To download at install time instead, run `npm install-scripts approve mongodb-memory-server` and `npm rebuild mongodb-memory-server` once. `package.json` (`"config"`) chooses MongoDB 8.0.38, the lab's version, and keeps `mongod` in `~/.cache/mongodb-binaries`, so later copies reuse it.

## Steps already done for you

- **Task 9:** steps 1 to 3 (the npm project, the packages, `tsconfig.json`, the scripts) and step 4 (`src/db.ts`, `.env.example`). Run only `npm install`.
- **Task 10:** step 10's file: `src/app.ts` exists, with both routers mounted. `src/server.ts` (step 12) is ready.
- **Task 12:** step 1 (the test packages and the `test` script, with the `config` lines) and steps 2 and 3, except the test data in `beforeEach`.
- **Task 13:** the first three keys of `openapi.yaml` (step 6).

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 8 | `docs/model.md` | the queries, collections, examples, diagram, reasons, keys and the rule |
| 9 | `src/models/*.ts`, `seed/loadSeed.ts` | the schemas, unique keys and the stops index; the seed script |
| 10 | `queries/search.mongodb.js`, `schemas.ts`, `routes/trains.ts`, `errors.ts`, `app.ts` | the pipeline, `searchQuery`, both routes, `NotFound`; 404 and 400 in the error handler |
| 11 | `schemas.ts`, `services/booking.ts`, `routes/bookings.ts`, `errors.ts`, `app.ts` | `bookingIn`, `toBookingOut`, `newPnr`, `bookSeat`, `getBooking`, `cancelBooking`, three routes; `SeatTaken`, `AlreadyCancelled`, 409 |
| 12 | `services/booking.ts`, `models/booking.ts`, `tests/setup.ts`, `tests/doubleBooking.test.ts`, `tests/bookings.test.ts` | the conditional update, the partial unique index, the transaction; the test data, the 20-request test and your two edge cases |
| 13 | `schemas.ts`, `queries/search.mongodb.js`, `routes/trains.ts`, `openapi.yaml` | the rules, `limit` and `offset`; sort, skip and limit; the five routes in OpenAPI |

Tasks 1 to 6 are learn cards and task 7 is the concept check. Task 14, the wrap-up, has no TODO: you write `railseat/README.md` and `EXPLAIN.md` yourself.

To see what is left, search the folder for `TODO` with Ctrl+Shift+F in VS Code. Delete each TODO comment when you have done it. When a `test.todo` becomes a real test, write it with `test(...)`.

## Good to know

- Local imports end in `.ts`, and type-only imports use `import type`: Node removes the types itself and checks nothing. `npm run typecheck` checks them.
- `tsconfig.json` sets `skipLibCheck`, so `tsc` checks your code, not the packages' own type files.
- The tests never use the lab: `tests/setup.ts` starts its own MongoDB.
- `BookingInput` in `schemas.ts` is `z.infer<typeof bookingIn>`: it fills itself in when you write `bookingIn`.

## What you still write yourself

Everything a task asks for: the data model, every schema field and index, the seed script, the pipeline, every route, service and error, the test data and every test, the OpenAPI paths, and your `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`.

This file is not your README. Delete it when no TODO is left, if you like.
