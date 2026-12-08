# Shortly starter (P7, Guided level)

This folder is a `shortly/` product folder with the set-up done: the npm project, TypeScript,
ESLint, Prettier, Vitest with an in-memory MongoDB, the folder layout, types and function
signatures. Every piece of logic a task asks for is a stub marked `TODO(task NN)`, where NN is
the task's number in module 9. You write all of them.

## What is included
- `api/`: one npm project for the API **and** the click worker (`package.json`, `package-lock.json`,
  `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`), with every package the module uses:
  `express`, `mongoose`, `zod`, `ioredis`, `bullmq`, `cors` and the test tools.
- `api/src/`: `app.ts`, `server.ts` and `db.ts` written; stubs in `codes.ts`, `config.ts`,
  `models/link.ts`, `routes/links.ts`, `cache.ts`, `ratelimit.ts`, `queue.ts`, `clicks.ts`,
  `worker.ts` and `visitors.ts`.
- `api/tests/setup.ts` (written) and one `test.todo` file for each test the tasks ask for.
- `api/profiles/profile-redirects.ts`: the outline of task 24's profile script.
- `Dockerfile`, `.dockerignore`, `compose.yaml`, `.env.example`: outlines with the names fixed.
- `k6/seed.mongodb.js`, `k6/redirects.js`: outlines.
- `web/`: the analytics page's project. The web part: see `web/STARTER-WEB.md`.

## Copy it in (task 8)
In Git Bash, in task 8's folder, then skip steps 1 and 2 of task 8:
```bash
git -C ~/mern-v3-kit pull
cp -r ~/mern-v3-kit/starters/p07-shortly shortly
ls shortly          # Dockerfile  STARTER.md  api  compose.yaml  k6  web
cd shortly/api
npm ci
npm test            # 7 todo: the tests are yours to write
```
The kit holds no `node_modules/`, so `cp -r` is fine here. From task 9 on, copy your own
`shortly/` forward with the `tar` one-liner from P1, never with `cp -r`:
```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - shortly | tar -xf -
```
Then run `npm install` in `shortly/api/` (and, from task 25, in `shortly/web/`).

## Steps the starter has already done
- Task 8 steps 1 and 2: the npm project, the scripts and the settings files. The later
  `npm install` lines (`ioredis` in task 20, `bullmq` in task 22, `cors` and `@types/cors` in
  task 25) are done too: running one again changes nothing.
- Task 8 step 4: `db.ts` is written. Task 8 step 8: `server.ts` is written, and `app.ts` except
  its `ZodError` answer. Task 8 step 11: `tests/setup.ts` is written; the tests are yours.
- Task 20 step 2: `cache.ts` creates the `redis` client. Task 20 step 6: `vitest.config.ts`
  already has `test.env` and `fileParallelism: false`.
- Task 22 step 1: `queue.ts` creates `clicksQueue` on a client with `enableOfflineQueue: false`.
  Task 24 step 4: that client is exported as `queueConnection`.
- Task 25 steps 4 and 5: the web project exists (see `web/STARTER-WEB.md`).

## Run it
```bash
cd shortly/api
npm run dev                       # the API on localhost:3000 (lab core profile running)
npm test                          # the tests (from task 20 they also need the lab's Redis)
npm run typecheck && npm run lint
cd .. && docker compose config -q # the outline is valid; the stack runs from task 11
```
Until task 8 is done, every route answers 500 with its `TODO(task 8)` text. Until task 12,
nothing imports `config.ts` (its `loadConfig` stub throws), so do not import it earlier.

## Your TODOs
Find them all with `grep -rn "TODO(task" .` in `shortly/`.

| Task | Files | What you write |
|---|---|---|
| 8 | `api/src/codes.ts` | `encodeBase62`, `newCode` |
| 8 | `api/src/models/link.ts`, `api/src/routes/links.ts` | the `Link` fields; `POST /links`, `GET /healthz`, `GET /links/:code/stats`, `GET /:code` |
| 8 | `api/src/app.ts`; `api/tests/codes.test.ts`, `links.test.ts` | the `ZodError` answer; the tests |
| 9 | `api/src/models/link.ts`, `routes/links.ts`, `tests/indexes.test.ts` | the two indexes; retry on 11000, `expires_in_days`, expired = 404; the tests |
| 10 | `Dockerfile`, `.dockerignore` | both stages, the user, the `CMD`; the four ignore lines |
| 11 | `compose.yaml` | the replica set, volumes, health checks, ports, `depends_on`, `init: true` on `api` |
| 12 | `api/src/config.ts`, `db.ts`, `server.ts`, `routes/links.ts` | the schema and `loadConfig`; use `config` everywhere |
| 12 | `.env.example`, `compose.yaml`, `api/tests/config.test.ts` | every setting; `env_file` and `REDIS_URL`; the test |
| 20 | `api/src/cache.ts`, `routes/links.ts`, `config.ts`, `.env.example` | `getTarget`; `PATCH /links/:code`; three settings |
| 20 | `api/tests/setup.ts`, `tests/cache.test.ts` | flush and disconnect Redis; the three cache tests |
| 21 | `api/src/ratelimit.ts`, `routes/links.ts`, `config.ts`, `.env.example`, `tests/ratelimit.test.ts` | the Lua bucket, `takeToken`, `rateLimit`; two settings; the tests |
| 22 | `api/src/queue.ts`, `clicks.ts`, `worker.ts`, `routes/links.ts` | `sendClick`, `countClick`, the worker; the redirect sends a job |
| 22 | `compose.yaml`, `api/tests/clicks.test.ts` | the `worker` service (with `api`'s `init: true`); the tests with `vi.mock` |
| 23 | `k6/seed.mongodb.js`, `k6/redirects.js` | the seed and the load test |
| 24 | `api/src/visitors.ts`, `routes/links.ts`, `api/profiles/profile-redirects.ts` | the slow id, then your fix; the profile script |
| 25 | `api/src/clicks.ts`, `routes/links.ts`, `app.ts`, `config.ts`, `.env.example` | per-day clicks and top links; `per_day`, `GET /stats/top`; CORS with `WEB_ORIGINS` |
| 25 | `web/` | see `web/STARTER-WEB.md` |

No TODO for task 26: the wrap-up writes `shortly/README.md` and `EXPLAIN.md`, which the starter
does not include. Task 7 (the practice Dockerfile) starts from an empty `practice/` folder at
every level.

## What you still write yourself
- Every TODO above, including every test. A `test.todo` counts only once you replace it.
- `shortly/README.md` (the `## Performance` table from task 23 on), and `evidence.md`,
  `NOTES.md`, `AI_LOG.md`, `EXPLAIN.md` and `concept-check.md` in each task folder.

## Windows notes
- Without an init process, Node runs as process 1 in the container and ignores Ctrl+C, and in
  Git Bash Ctrl+C may not reach it at all. Task 10 runs the image with
  `docker run --rm --init --name shortly-t10 ...` and stops it with `docker stop shortly-t10`;
  in Compose, `api` (task 11) and `worker` (task 22) get `init: true`.
- A `docker` command that names a path inside a container needs `MSYS_NO_PATHCONV=1` in front.
  The commands in this module's briefs do not.
