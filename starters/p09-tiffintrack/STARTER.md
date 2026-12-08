# TiffinTrack Guided starter (P9, module 11, weeks 16 and 17)

This folder is a ready-made `tiffintrack/` project for the Guided level of P9.
It does the set-up for you: one npm project for the API, the WebSocket server
and the simulator, TypeScript, Vitest with an in-memory MongoDB, ESLint,
Prettier, the folder layout, and the name and signature of every function the
briefs ask for. It gives you no answers: each stub throws
`new Error("TODO(task NN): ...")` or carries a `TODO(task NN)` comment, and
you write it in task NN of module 11.

The web part: see `web/STARTER-WEB.md`.

## What is included

- `package.json` and `package-lock.json`: `express`, `zod`, `ioredis`, `ws`
  and `mongoose`; for development `typescript` 6.0, `vitest`, `supertest`,
  `mongodb-memory-server`, ESLint and Prettier, with their types. The scripts
  `api`, `ws`, `sim`, `test`, `typecheck`, `lint`, `format` and `format:check`.
  The `config` lines pin the test MongoDB to the lab's version.
- `tsconfig.json`, `vitest.config.ts` (Redis database 1, files one after
  another), `eslint.config.js`, `.prettierignore`, `.gitignore`, `.env.example`.
- `api/src/`: `app.ts` (the routes and the one error handler), `server.ts`,
  `db.ts`, `redis.ts`, `errors.ts` (`HttpError`), `points.ts`,
  `orderStates.ts`, `orderEvents.ts`, `geo.ts`, `models/` (`order.ts`,
  `rider.ts`, `point.ts`) and `services/riders.ts`.
- `ws/src/`: `server.ts`, `client.ts` (`connectLive`) and `watch.ts`.
- `simulator/sim.ts` with its flags (`--riders`, `--seconds`, `--block`, `--flaky`).
- `tests/`: `setup.ts` (its parts are commented out until tasks 10, 11 and
  16), `fixtures.ts`, and one file per test group with a `test.todo` per test.
- `docs/data-model.md` with the three headings of task 16.

## Copy it in (task 8)

Run `git pull` in `~/mern-v3-kit` first. Then, in Git Bash, in task 8's folder:

```bash
cp -r ~/mern-v3-kit/starters/p09-tiffintrack tiffintrack
cd tiffintrack
npm install
```

Task 8's step 1 (the npm project and its packages) and step 2 (`tsconfig.json`
and the scripts) are done. Task 9's `npm install ioredis ws` and task 11's
`npm pkg set config...` and `npm install mongoose mongodb-memory-server` are
done too: if you run them, nothing changes. npm's install-scripts warning for
`mongodb-memory-server` is harmless.

Copy the starter only once, in task 8. From task 9 on, copy your own folder
forward without `node_modules/`, in the new task's folder:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - tiffintrack | tar -xf -
cd tiffintrack
npm install
```

## Run it

```bash
npm test            # 19 todo, until you write them
npm run typecheck   # no errors
npm run lint        # no problems
npm run api         # TiffinTrack API on http://localhost:3000
npm run sim         # prints a TODO line until task 8
```

`npm run ws` stops with `TODO(task 9)` until you write the server. From task
9 start the lab's `core` profile (`docker compose --profile core up -d` in
`~/mern-v3-kit/cloudlab`): the API, the WebSocket server and, from task 10,
the tests need its Redis. Each setting has a default; copy `.env.example` to
`.env` only to change one. A stub you have not written answers 500 and logs
`TODO(task NN)`, so the log says which task it belongs to.

## Your TODOs

| Task | Files                                                                                                                                                                           | What you write                                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8    | `api/src/app.ts`, `simulator/sim.ts`, `tests/points.test.ts`                                                                                                                    | `pointIn`, `POST /riders/:id/points`; `ride` and running every rider; two tests                                                                                             |
| 9    | `api/src/app.ts`, `ws/src/server.ts`, `ws/src/watch.ts`                                                                                                                         | publishing to `rider:<id>`; `sendTo`, `onConnection`, `heartbeat`, `start`; the watcher                                                                                     |
| 10   | `api/src/points.ts`, `api/src/app.ts`, `ws/src/server.ts`, `ws/src/client.ts`, `ws/src/watch.ts`, `simulator/sim.ts`, `tests/setup.ts`, `tests/duplicates.test.ts`              | `isNewPoint` (simple, then atomic), `riders:latest`, the snapshot, `connectLive`, `--flaky`; switch on Redis in `setup.ts`; the race test                                   |
| 11   | `api/src/models/order.ts`, `orderStates.ts`, `orderEvents.ts`, `app.ts`, `server.ts`, `ws/src/server.ts`, `tests/setup.ts`, `tests/status.test.ts`, `tests/orderEvents.test.ts` | the first Order schema, `NEXT`, `watchOrders`, the three order routes, connecting and watching in `server.ts`, `/ws/orders/:id`; switch on MongoDB in `setup.ts`; the tests |
| 16   | `docs/data-model.md`, `api/src/models/*.ts`, `api/src/points.ts`, `api/src/app.ts`, `api/src/server.ts`, `tests/setup.ts`, `tests/points.test.ts`                               | the design note; the full Order, Rider and Point schemas; `storePoint`; the init lines in `setup.ts` and `server.ts`; one test                                              |
| 17   | `api/src/models/rider.ts`, `api/src/services/riders.ts`, `tests/near.test.ts`                                                                                                   | the 2dsphere index, `ridersNear`, two tests                                                                                                                                 |
| 20   | `api/src/services/riders.ts`, `api/src/app.ts`, `tests/fixtures.ts`, `tests/nearest.test.ts`                                                                                    | `nearestFreeRiders`, `claimRider`, `GET /riders/nearest`, the claim in `POST /orders`, freeing on delivery, `addRider`, four tests                                          |
| 21   | `api/src/geo.ts`, `api/src/app.ts`, `tests/geo.test.ts`                                                                                                                         | `haversineM`, `averageSpeedKmh`, `etaMinutes`, `distance_m` and `eta_minutes` in `GET /orders/:id`; four tests                                                              |

Tasks 18 and 19 are in `web/` (see `web/STARTER-WEB.md`). Tasks 1 to 5 and 12
to 14 are learn cards, tasks 6 and 15 concept checks and task 7 practice: none
of them uses the starter. Task 22, the wrap-up, has no TODO: `README.md` and
`EXPLAIN.md` are yours. This `STARTER.md` is not your README.

When you reach a task, change its `test.todo` lines to tests with bodies. In
`tests/setup.ts`, remove the `//` in front of that task's lines. Search the
folder for `TODO(task` (Ctrl+Shift+F in VS Code) to see what is left, and
delete each TODO comment when it is done.

## What you still write yourself

- Every function body, route, schema field and test the tasks ask for.
- `evidence.md`, `AI_LOG.md`, `README.md` and `EXPLAIN.md`, and every other
  file a brief names.
