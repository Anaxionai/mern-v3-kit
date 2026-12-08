# TiffinTrack on Kubernetes add-on (P12, module 14, weeks 20 and 21)

These files go into your own `tiffintrack/` folder from P9. They are templates
with TODOs: each Kubernetes object has its structure and names, and you fill in
the values and blocks a task asks for. Nothing in your folder is replaced. Every
TODO names its task: `TODO(task NN)`. The web part: see `web/STARTER-WEB.md`.

## What is included

- Ready to build, as in P7: `api/Dockerfile` (the `watcher` runs it too),
  `ws/Dockerfile`, `simulator/Dockerfile` (an `ENTRYPOINT`, so the Deployment's
  `args` reach `sim.ts`) and `.dockerignore`.
- `k8s/`: `mongo.yaml`, `redis.yaml`, `api.yaml`, `watcher.yaml`, `ws.yaml` and
  `sim.yaml` (task 9); `web.yaml`, `ingress.yaml` and `README.md` (task 10);
  `config.yaml` and `secret.yaml.example` (task 11); `ws-hpa.yaml` (task 22).
- Stubs: `api/src/health.ts` (task 21), `api/src/metrics.ts` and
  `api/src/telemetry.ts` (task 25); `tests/health.test.ts` (task 21).
- `scripts/wsLoad.ts` (task 22) and `scripts/orderLoop.ts` (task 23), options ready.
- `helm/tiffintrack/Chart.yaml` (ready) and `values.yaml` (TODO) for task 24;
  `observability/setup.md` (task 26).

## Copy it in (task 9)

In Git Bash, in task 9's folder, after you copy your `tiffintrack/` forward:

```bash
git -C ~/mern-v3-kit pull
cp -rnv ~/mern-v3-kit/starters/p12-tiffintrack-k8s/. tiffintrack/
rm tiffintrack/STARTER.md tiffintrack/web/STARTER-WEB.md
```

`-n` never replaces a file you already have, and `-v` lists every file it copies.
A file missing from the list means you had one with that name: merge by hand.
Until task 25, `metrics.ts` and `telemetry.ts` keep their package imports
commented out, so `npm run typecheck` and `npm test` pass without those packages.

## How the templates work

- The task 9 files are real objects with empty values. Fill in every
  `TODO(task 9)` before your first `kubectl apply -f k8s/`.
- `web.yaml`, `ingress.yaml`, `config.yaml` and `ws-hpa.yaml` hold only comments
  until their task, so `kubectl apply -f k8s/` skips them. In that task, select
  from `# apiVersion` to the end and press Ctrl+/.
- A later TODO sits where its change goes, for example `TODO(task 21)` for the
  probes in `api.yaml`. `kubectl apply -f k8s/` skips `secret.yaml.example`.
- In task 24 Helm reads comments too: never type two curly braces in a comment.

## Lines to change in your own files

- Task 9, step 1: remove the defaults of `MONGODB_URI` (`api/src/db.ts`),
  `REDIS_URL` (`api/src/redis.ts`, `ws/src/server.ts`) and `API_URL`
  (`ws/src/server.ts`, `simulator/sim.ts`); a missing one prints
  `Missing setting <NAME>` and exits with code 1. The tests still pass:
  `vitest.config.ts` sets `REDIS_URL`, and they never import `db.ts`.
- Task 9, step 2: in `api/src/server.ts`, after `connectDb()`, first
  `await Point.init()` and `await Rider.init()` (so the time series collection
  and the 2dsphere index exist before the first point arrives), then:
  ```ts
  if (process.env.WATCH_CHANGES === "true") watchOrders((channel, text) => redis.publish(channel, text));
  ```
  and add `WATCH_CHANGES=true` to `.env` and `.env.example`.
- Task 10, step 1: `web/src/config.ts` (see `web/STARTER-WEB.md`).
- Task 21: in `api/src/app.ts`, `import { healthRouter } from "./health.ts";` and
  `app.use(healthRouter);` after `express.json()`.
- Task 23: in `app.ts`, a middleware before the routes that sets the header
  `X-App-Version: 0.3.0` on every response.
- Task 25: in `app.ts`, `app.use(recordRequest)` before the routes and
  `app.get("/metrics", metricsEndpoint)`; the `find-nearest-rider` span around the
  nearest-rider query in `POST /orders`; and the `CMD` in `api/Dockerfile`.

## Your TODOs

| Task | Files | What you write |
| ---- | ----- | -------------- |
| 9 | `k8s/mongo.yaml`, `redis.yaml`, `api.yaml`, `watcher.yaml`, `ws.yaml`, `sim.yaml` | labels and selectors, images and tags, ports, env with Service names, `sim`'s args |
| 10 | `k8s/web.yaml`, `k8s/ingress.yaml`, `k8s/README.md` | the web Deployment and Service, the four Ingress paths, the flowchart |
| 11 | `k8s/config.yaml`, `secret.yaml.example`, `redis.yaml`, `api.yaml`, `watcher.yaml`, `ws.yaml`, `sim.yaml` | the ConfigMap, fake Secret values, the Redis password, `envFrom` and `secretKeyRef` |
| 20 | `k8s/mongo.yaml`, `k8s/redis.yaml` | StatefulSets, the startup probe, volume claims, headless Services |
| 21 | `api/src/health.ts`, `tests/health.test.ts`, `k8s/api.yaml`, `k8s/ws.yaml` | `/healthz` and `/readyz`, two tests, three probes each |
| 22 | every container in `k8s/`, `k8s/ws-hpa.yaml`, `k8s/ws.yaml`, `scripts/wsLoad.ts` | requests and limits, the autoscaler, no `replicas` for `ws`, `viewer` and the run |
| 23 | `k8s/api.yaml`, `scripts/orderLoop.ts` | strategy, `preStop`, change-cause; `oneOrder` and the timer |
| 24 | `helm/tiffintrack/values.yaml` | every value the templates read |
| 25 | `api/src/telemetry.ts`, `api/src/metrics.ts`, `api/Dockerfile` | the SDK, the two metrics, `recordRequest`, `metricsEndpoint`, the `--import` CMD |
| 26 | `observability/setup.md` | the install commands; your dashboard JSON beside it |

Task 12 (break and fix) has no TODO: it asks you to read the cluster's output.
Task 27, the wrap-up, has no TODO: the README update and `EXPLAIN.md` are yours.

## What you still write yourself

- Every value marked TODO; the brief gives the numbers.
- The `templates/` folder of the chart (task 24), copied from `k8s/`; your own
  span (task 25); the dashboard (task 26).
- `evidence.md`, `AI_LOG.md`, `EXPLAIN.md` and the README update.
