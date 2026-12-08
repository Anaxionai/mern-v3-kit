# ReelPipe Guided starter (P8, module 10, weeks 14 and 15)

This folder is a ready-made `reelpipe/` project for the Guided level of P8. It
does the set-up for you: one npm project for the API, the worker and the
Lambda function, TypeScript, Vitest, ESLint, Prettier, the worker's
Dockerfile, the folder layout, and the name and signature of every function
the briefs ask for. It gives you no answers: each stub throws
`new Error("TODO(task NN): ...")` or carries a `TODO(task NN)` comment (in the
JSON files, a `"TODO(task NN): ..."` value), and you write it in task NN of
module 10.

The web part: see `web/STARTER-WEB.md`.

## What is included

- `package.json` and `package-lock.json`: every package the module uses (AWS
  SDK v3 for S3 and SQS, `@azure/storage-blob`, `@google-cloud/storage`,
  `google-auth-library`, `@google-cloud/pubsub`, Express, Zod, `cors`; for
  development TypeScript 6.0, Vitest, supertest, esbuild, ESLint, Prettier).
  Scripts `dev`, `start`, `test`, `typecheck`, `build:lambda`, `lint`,
  `format`, `format:check`.
- `tsconfig.json`, `vitest.config.ts` and `tests/setup.ts` (loads `.env`),
  `eslint.config.js`, `.prettierignore`, `.gitignore`, `.dockerignore`,
  `.env.example` with every setting of the module.
- `api/src/`: `app.ts` (routes and the error handler), `server.ts`, `aws.ts`
  (the three client options), `status.ts`, `jobs.ts`, `storage/` (the
  `StorageBackend` interface and three adapter classes) and `queues/` (the
  `JobQueue` interface and two adapter classes).
- `worker/`: `src/worker.ts`, `src/ffmpeg.ts`, `src/backoff.ts` and a ready
  `Dockerfile` (`node:26-alpine` with ffmpeg); `compose.yaml` for the worker.
- `lambda/`: `handler.ts`, `deploy.sh`, `test-event.json` and the policy and
  notification files. `aws/`, `azure/` and `gcp/`: set-up scripts.
- `tests/`: one file per test group, with a `test.todo` per test.

Not included, because they are yours: `.env` (copy `.env.example` and fill
it in from the kit's READMEs), `evidence.md`, `AI_LOG.md`, `cloud.md` (task
27), `README.md` and `EXPLAIN.md` (task 28).

## Copy it in (task 9)

Run `git pull` in `~/mern-v3-kit` first. Then, in Git Bash, in task 9's folder:

```bash
cp -r ~/mern-v3-kit/starters/p08-reelpipe reelpipe
cd reelpipe
npm install
cp .env.example .env
```

Task 9's steps 1, 2 and 4 are done (the npm project, the packages and the
scripts), and step 6 (`api/src/aws.ts`). Later installs in the briefs
(`@aws-sdk/client-sqs`, Vitest, esbuild, the Azure and Google packages) are
done too: if you run them, nothing changes. Keep Floci's fake keys in `.env`.
npm warns that `esbuild` and `protobufjs` have install scripts: harmless,
both work without them (`npm run build:lambda` checks esbuild).

Copy the starter only once, in task 9. From task 10 on, copy your own folder
forward without `node_modules/` and `dist/`, in the new task's folder:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - reelpipe | tar -xf -
cd reelpipe
npm install
```

## Run it

```bash
npm test            # 11 todo, until you write them
npm run typecheck   # no errors
npm run lint        # no problems
npm run dev         # ReelPipe API on http://localhost:3000
```

A route you have not written answers 500 and logs `TODO(task NN)`. The tests
from task 11 need Floci (`docker compose --profile aws up -d` in
`~/mern-v3-kit/cloudlab`); the worker runs with `docker compose up --build worker`.

## Your TODOs

| Task | Files                                                                                                                                                      | What you write                                                                                                                              |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 9    | `api/src/app.ts`, `aws/api-policy.json`                                                                                                                    | `uploadIn`, `POST /uploads`; the policy                                                                                                     |
| 10   | `aws/setup.sh`, `aws/cors.json`                                                                                                                            | the bucket's CORS rule (the page is in `web/`)                                                                                              |
| 11   | `api/src/status.ts`, `jobs.ts`, `app.ts`, `aws/setup.sh`, `tests/complete.test.ts`                                                                         | `writeStatus`, `readStatus`, `listStatuses`, `sendJob`, `complete` and the two `GET` routes, the queue, two tests                           |
| 12   | `worker/src/ffmpeg.ts`, `worker/src/worker.ts`, `compose.yaml`, `aws/worker-policy.json`                                                                   | `runFfmpeg`, `processVideo` and the loop, the container's Floci address, the policy                                                         |
| 14   | `worker/src/backoff.ts`, `worker/src/worker.ts`, `aws/setup.sh`, `aws/redrive.json`, `tests/backoff.test.ts`                                               | `backoffSeconds`, retries and skipping a ready job, the dead-letter queue, the test                                                         |
| 21   | `lambda/*`, `api/src/app.ts`, `tests/handler.test.ts`                                                                                                      | `videoIds`, `handler`, `deploy.sh`, the role and the notification, `JOB_TRIGGER=event`, the test                                            |
| 22   | `worker/src/worker.ts`, `compose.yaml`                                                                                                                     | `SLOW_SECONDS`, the SIGTERM handler, `stop_grace_period`                                                                                    |
| 23   | `api/src/storage/backend.ts`, `storage/s3.ts`, `queues/index.ts`, `queues/sqs.ts`, `app.ts`, `status.ts`, `worker/src/worker.ts`, `tests/backends.test.ts` | `backendFor`, `getBackend`, `S3Backend`, `getQueue`, `SqsQueue`; move every SDK call behind them; delete `aws.ts` and `jobs.ts`; four tests |
| 24   | `api/src/storage/azureBlob.ts`, `azure/setup.ts`, `compose.yaml`                                                                                           | `AzureBlobBackend`, the container and its CORS rule                                                                                         |
| 25   | `api/src/storage/gcs.ts`, `api/src/queues/pubsub.ts`, `gcp/setup.ts`, `compose.yaml`                                                                       | `GcsBackend`, `PubSubQueue`, the bucket, topics and subscriptions; the worker's Google settings                                             |
| 26   | `tests/backends.test.ts`                                                                                                                                   | the port check, `describe.skipIf`, unique prefixes, three more tests                                                                        |

Tasks 10 and 13 also have TODOs in `web/`. Tasks 1 to 6 and 15 to 19 are
learn cards, tasks 7 and 20 concept checks and task 8 practice: none uses the
starter. Task 27 (`cloud.md`) and task 28 (the wrap-up) have no TODO: they are
your own writing. This `STARTER.md` is not your README.

When you reach a task, change its `test.todo` lines to tests with bodies.
Search the folder for `TODO(task` (Ctrl+Shift+F in VS Code) to see what is
left, and delete each TODO when it is done.

## What you still write yourself

- Every function body, route, adapter method, script line and test the tasks
  ask for, and every policy, CORS rule and notification value.
- `evidence.md`, `AI_LOG.md`, `cloud.md`, `README.md` and `EXPLAIN.md`.
