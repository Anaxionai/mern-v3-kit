# RailSeat at scale: the Guided add-on for P10 (module 12, week 18)

An add-on: new files for **your own** `railseat/` folder, the one you copy forward from P6, with the same paths. It never replaces a file you have. You get the outline of the 1-million-booking generator, the k6 script, a `perf.md` with every section the briefs ask for, the `reports/` npm project for the PostgreSQL copy, and the Ask RailSeat files. Every piece of logic, and every index choice, is `TODO(task NN)`, where NN is the task number in module 12. P10 has no web part.

## What is included

| Path in `railseat/` | What it is |
|---|---|
| `api/scripts/makeBookings.ts` | the constants, the connection and the order of the work; each step is a TODO |
| `api/scripts/indexRules.ts` | reads the rules file; creating the table and the upserts are TODOs |
| `api/src/pg.ts`, `api/src/rag/chunk.ts`, `gemini.ts`, `retrieve.ts` | `pool`, `splitRules`, `embed`, `answer`, `topRules`: TODOs |
| `api/src/routes/ask.ts` | `askRouter` with `POST /ask` and `MAX_DISTANCE`: TODOs |
| `api/tests/pagination.test.ts`, `chunk.test.ts`, `ask.test.ts` | `test.todo` plans |
| `perf/endpoint.js`, `perf/perf.md` | the k6 settings (the request is a TODO); every section heading, each with a TODO |
| `reports/package.json`, `package-lock.json`, `tsconfig.json`, `.env.example`, `.gitignore` | the npm project of task 10, step 1, ready: `pg`, `mongodb`, TypeScript 6.0, scripts `load` and `typecheck` |
| `reports/schema.sql`, `load.ts`, `reports.sql` | the tables, `placeholders`, `insertBatch` and the copy, the three reports: TODOs |

## Copy it in (task 7)

Run `git -C ~/mern-v3-kit pull`. Then, in Git Bash, in task 7's folder, after you copied `railseat/` from P6:

```bash
cp -rn ~/mern-v3-kit/starters/p10-railseat-scale/{api,perf,reports} railseat/
```

`-n` never overwrites a file you have. Then do task 7's step 1 (`npm install mongodb` in `railseat/api/`). `npm test` and `npm run typecheck` pass with the add-on in: the new tests are `todo`, and the new files import only packages you have.

## Lines to add to your own files

All in `railseat/api/` unless named otherwise, each when its task comes.

- **Task 7.** `package.json`: `npm pkg set scripts.make:bookings="node --env-file-if-exists=.env scripts/makeBookings.ts"`. `src/models/booking.ts`: `{ timestamps: true }` if your schema has no `createdAt`.
- **Task 8.** `src/routes/admin.ts` (behind `requireRole("admin")`): add this route, which you write. The indexes go in `src/models/booking.ts`, chosen from your `explain()` plans: no add-on file holds them, because choosing them is the task.
  ```ts
  /** GET /admin/bookings?status=&limit=&offset=: one status (default confirmed), newest first.
   *  Task 9: after=<cursor> instead of offset, and { bookings, next_cursor } (null on the last page). */
  adminRouter.get("/admin/bookings", async (req, res) => {
    throw new Error("TODO(task 8): write GET /admin/bookings");
  });
  ```
- **Task 9.** `src/db.ts`: `mongoose.set("debug", true)` while you count queries; remove it before you commit.
- **Task 10.** `reports/`: run `npm install` (step 1 is done for you), `cp .env.example .env`. Steps 2 to 11 are yours.
- **Task 11 on.** Every copy-forward runs `npm install` in `railseat/api/` and `railseat/reports/`.
- **Task 13.** `npm install @google/genai pg pgvector` and `npm install -D @types/pg` (step 2). `package.json`: `npm pkg set scripts.index:rules="node --env-file-if-exists=.env scripts/indexRules.ts"`. `src/app.ts`: `app.use(askRouter)` below `app.use(currentUser)` (`/ask` is not public). `.env.example`: `GEMINI_API_KEY`, `GEMINI_CHAT_MODEL`, `GEMINI_EMBED_MODEL`, `DATABASE_URL`, names only.

## Run it

```bash
# in the kit's cloudlab/ folder: MongoDB, and from task 10 PostgreSQL beside it
docker compose --profile mongo --profile sql up -d
# in railseat/api/
npm run make:bookings                     # task 7, 4 to 10 minutes
npm test                                  # the new tests show as todo until you write them
npm run typecheck
# in railseat/reports/
npm run load                              # task 10, 8 to 12 minutes
npm run typecheck
```

k6 runs in Docker, from `railseat/`: see the first lines of `perf/endpoint.js`.

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 7 | `api/scripts/makeBookings.ts`, `perf/perf.md` | the five steps of the generator; `## Data` |
| 8 | `perf/endpoint.js`, `perf/perf.md`, your `routes/admin.ts`, your models | the request; `## Baseline`, `## How measured`, `## Fix 1`, `## Index sizes`; `GET /admin/bookings`; two or more indexes |
| 9 | your `routes/admin.ts`, `api/tests/pagination.test.ts`, `perf/perf.md` | the keyset pages and the N+1 fix; 2 tests; `## Pagination`, `## N+1` |
| 10 | `reports/schema.sql`, `reports/load.ts` | the four tables; `placeholders`, `insertBatch`, the copy |
| 11 | `reports/reports.sql` | reports A, B and C |
| 12 | `reports/schema.sql`, `perf/perf.md` | the report index; `## Report timings`, `## Report fix` |
| 13 | `api/src/pg.ts`, `src/rag/*.ts`, `scripts/indexRules.ts`, `src/routes/ask.ts`, `tests/chunk.test.ts`, `tests/ask.test.ts` | `pool`; `splitRules`, `embed`, `answer`, `topRules`; the indexing; `POST /ask`, `MAX_DISTANCE`; 2 and 2 tests |
| 14 | `perf/perf.md`, `api/src/rag/retrieve.ts`, `api/src/routes/ask.ts` | `## Summary`, `## What it cost`, `## Not fixed`; timing the three steps of `/ask` (embedding and query in `topRules`, the chat call in `/ask`) |

Task 15, the wrap-up, has no TODO: you write `railseat/README.md` and `EXPLAIN.md`. Tasks 1 to 6 are learn cards and the concept check.

Search for `TODO(task` in VS Code (Ctrl+Shift+F) to see what is left. When a `test.todo` becomes a real test, write it with `test(...)`.

## What you still write yourself

Every TODO above, your indexes, and your `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`. Never commit generated data, `.env` or a key. From task 8 on, copy your own `railseat/` forward with `tar`, as in P1:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```
