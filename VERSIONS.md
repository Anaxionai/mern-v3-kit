# Versions

The tools, images and libraries MERN-V3 uses, and the version of each.
Briefs never name versions: when a version matters, a task points here.
**Checked on 25 November 2026** (esbuild, the AWS CLI minimum and the Lambda runtime added on 26 November 2026) against each project's release page, the Node.js release schedule (github.com/nodejs/Release), the npm registry (`npm view <package> version`), Docker Hub, the Microsoft and Google container registries, GitHub releases and `winget show`.

How to read the tables:

- **Pinned** means: use exactly this version. The kit's own files use it, such as `cloudlab/docker-compose.yml`.
- **Course version** means: install this version. A newer patch release (the last number) is fine.
- **Tested** means: the version the course was tested with. Your project's `package-lock.json` pins the exact version you get.

## On your laptop (Windows)

[`setup/windows.md`](setup/windows.md) installs these in weeks 1 and 2.

| Tool | Version | Kind | When | Notes |
|---|---|---|---|---|
| Windows | 11, version 23H2 or newer | minimum | week 1 | Docker Desktop needs 23H2 (build 22631) or newer |
| Git for Windows (Git Bash) | 2.56.1 | course version | week 1 | Any 2.45 or newer works. `winget install -e --id Git.Git` gives 2.56.1 |
| VS Code | the newest | — | week 1 | It updates itself. Extensions: ESLint, Prettier |
| Node.js | **26.13.1 LTS ("Lithium")** | course version | week 1 | The **Active LTS** line: v26 became LTS on 28 October 2026, moves to maintenance on 20 October 2027 and is supported until 30 April 2029 (Node.js release schedule). 26.13.1 was released on 10 November 2026. `winget install --id OpenJS.NodeJS.LTS --exact` gives 26.13.1. Node.js 24 is in maintenance and Node.js 22 ends on 30 April 2027, in the middle of the course: do not use them |
| npm | 11.20.0 | tested | week 1 | Comes with Node.js 26.13.1. npm 12 exists; keep the npm that comes with Node.js |
| Docker Desktop | 4.100.1 | course version | week 2 | `winget` gives 4.100.1; the kit's lab was tested on 4.99.0, and both work. With the WSL 2 engine. Free under the Personal plan for individual learning, and for small businesses with fewer than 250 employees and less than $10 million in yearly revenue |
| WSL | 2.1.5 or newer | minimum | week 2 | Docker Desktop runs on it. Check with `wsl --version`; update with `wsl --update` |

### How the course runs TypeScript

Node.js 26 runs `.ts` files itself: **type stripping** is stable. `node src/cli.ts` removes the types and runs the JavaScript; it does not check types. So every Node project has two commands:

- `node src/file.ts` (or `npm run dev`) runs the code;
- `npx tsc --noEmit` (or `npm run typecheck`) checks the types.

Type stripping accepts only TypeScript that can be erased: no `enum`, no `namespace`, no constructor parameter properties. Imports name the `.ts` file, such as `import { app } from './app.ts'`. The starters' `tsconfig.json` sets `erasableSyntaxOnly`, `verbatimModuleSyntax`, `allowImportingTsExtensions`, `noEmit`, `strict` and `skipLibCheck`, so `tsc` reports anything Node cannot run and checks your code, not the packages' own type files. No `tsx` or `ts-node` is needed. Node.js 26 has no `--experimental-transform-types`.

**TypeScript 6.0 for Node code; the Vite template's 7 for web apps.** TypeScript 7.0.2 (the new native compiler) is the newest release, but `typescript-eslint` 8.74.0, the newest, accepts only TypeScript below 6.1 (checked on 25 November 2026: its TypeScript 7 support is still a preview for 7.1 betas). Every Node project (CLI, API, worker, scripts) therefore uses ESLint with TypeScript 6.0: install it with `npm install --save-dev typescript@6.0` (the starters pin `~6.0.3`). The web apps made with `npm create vite` use the template's TypeScript 7 and its `oxlint` linter, which need no `typescript-eslint`.

## Cloud lab images

These are pinned in [`cloudlab/docker-compose.yml`](cloudlab/docker-compose.yml). Do not change them in your own copy.

| Service | Profile | Image | Kind | Notes |
|---|---|---|---|---|
| MongoDB 8.0 | `mongo`, `core` | `mongo:8.0.38` | pinned | A one-node replica set `rs0`. The image includes `mongosh`, `mongoimport` and `mongoexport`. MongoDB 8.0 is the newest server line in Mongoose 9's compatibility table; `mongo:9.0.8` exists but is not listed there yet |
| Mailpit | `mongo`, `core` | `axllent/mailpit:v1.34.0` | pinned | Catches every email your app sends. Released 17 November 2026 |
| Redis 8 | `core` | `redis:8.12.0-alpine` (the `redis:8-alpine` line) | pinned | Started with `--maxmemory-policy noeviction`, which BullMQ needs. **Licence:** Redis 8 is offered under RSALv2, SSPLv1 or **AGPLv3**, at your choice. Running it for your own app, on your laptop or your own server, is fine under each. If you ever offer Redis itself to others as a service, read the licences, or use Valkey, the BSD-licensed fork that BullMQ also supports |
| PostgreSQL 16 with pgvector | `sql` | `pgvector/pgvector:0.8.7-pg16` | pinned | PostgreSQL 16.16 and pgvector 0.8.7. Switch the extension on once per database: `CREATE EXTENSION IF NOT EXISTS vector;` |
| Floci (AWS emulator) | `aws` | `floci/floci:2.5.0` | pinned | MIT licence, no account. Released 15 November 2026. The `-compat` tags add the AWS CLI inside the container; the course does not need them |
| Azurite (Azure Storage emulator) | `azure` | `mcr.microsoft.com/azure-storage/azurite:3.38.0` | pinned | Released 19 November 2026 |
| fake-gcs-server (Cloud Storage emulator) | `gcp` | `fsouza/fake-gcs-server:1.56.1` | pinned | The newest release (24 August 2026) |
| Google Cloud CLI emulators (Pub/Sub) | `gcp` | `gcr.io/google.com/cloudsdktool/google-cloud-cli:594.0.1-emulators` | pinned | |
| Toxiproxy | `drill` | `ghcr.io/shopify/toxiproxy:2.13.0` | pinned | The newest release (14 October 2026) |

The first Lambda call on Floci downloads the Lambda base image `public.ecr.aws/lambda/nodejs:24` (612 MB on disk) once.

**Lambda runtime: `nodejs24.x`** (pinned), with esbuild's `--target=node24`. AWS also offers `nodejs26.x`, but Floci 2.4.0 refused it when the function was called (checked on 25 November 2026), so the course's Lambda functions (P8) use `nodejs24.x` on Floci and on AWS.

## Images for the kit's data generators

| Use | Image | Kind | Notes |
|---|---|---|---|
| Running `data/upi/make_statement.py` and `data/railseat/make_seed.py` | `python:3.12-alpine` (Python 3.12.16) | course version | You install no Python: Docker runs the script. See each folder's README |

## Images for your own Dockerfiles, Compose files and clusters

| Use | Image | Kind | Notes |
|---|---|---|---|
| Node.js services (API, worker, simulator) | `node:26-alpine` (now `node:26.13.1-alpine`) | course version | Every Dockerfile, and the build stage of a web Dockerfile |
| MongoDB in your own Compose file or cluster | `mongo:8.0` (now `mongo:8.0.38`) | course version | As a one-node replica set, with the same health check as the lab |
| Redis in your own Compose file or cluster | `redis:8-alpine` (now `redis:8.12.0-alpine`) | course version | With `--maxmemory-policy noeviction` for BullMQ |
| Serving a built web app | `nginx:1.30.8-alpine` | pinned | The stable line. The TiffinTrack web image (P12) |
| HTTPS reverse proxy (Caddy 2) | `caddy:2-alpine` (now `caddy:2.11.9-alpine`) | course version | P13 and the capstone deploy |
| Prometheus | `prom/prometheus:v3.16.0` | pinned | P13 (Compose), and P12 if you run it outside Helm. The Helm chart `prometheus-community/prometheus` 31.0.2 ships v3.16.0 and scrapes once a minute |
| Grafana | `grafana/grafana:13.3.2` | pinned | P13 (Compose), and P12 if you run it outside Helm. The Helm chart `grafana-community/grafana` 14.7.1 ships Grafana 13.3.2 |
| k6 in Docker | `grafana/k6:2.4.0` | course version | The same k6 as the Windows install below |
| Trivy | `aquasec/trivy:0.76.2` | pinned | P11: scan an image without installing Trivy |
| AWS CLI in Docker | `amazon/aws-cli:2.42.3` | course version | Only if you cannot install the AWS CLI on Windows |

## Later tools on your laptop

[`setup/windows.md`](setup/windows.md) lists the `winget` line for each, and the week you first need it.

| Tool | Version | Kind | First needed | Notes |
|---|---|---|---|---|
| AWS CLI v2 | 2.42.2 | course version | week 3 (MAP) | `winget install -e --id Amazon.AWSCLI`. **2.32.0 is the minimum**: `aws login` (P13) needs 2.32.0 or newer. Check with `aws --version` |
| act | 0.2.98 | course version | week 5 (P1) | Runs GitHub Actions workflows on your laptop, with Docker Desktop. `winget install -e --id nektos.act` |
| k6 | 2.4.0 | course version | week 12 (P7) | Load tests. `winget install -e --id GrafanaLabs.k6` |
| OpenTofu | 1.13.9 | course version | week 19 (P11) | `winget install -e --id OpenTofu.Tofu --version 1.13.9`. 1.13.10 (23 November 2026) is on GitHub and not yet on winget; either works |
| `hashicorp/aws` provider | 6.72.0 | pinned | week 19 (P11) | In `main.tf`: `version = "6.72.0"` inside `required_providers`. Checked against Floci in FSPY-V3; 6.74.0 is the newest |
| Trivy | 0.76.2 | course version | week 19 (P11) | Run it as the image above, or `winget install -e --id AquaSecurity.Trivy` |
| k3d | 5.9.0 | course version | week 20 (P12) | `winget install -e --id k3d.k3d --version 5.9.0`. Its default cluster image is k3s 1.35.5 |
| k3s (inside k3d) | `rancher/k3s:v1.35.5-k3s1` | pinned | week 20 (P12) | k3d 5.9.0's default image, checked with `k3d version` |
| kubectl | 1.35.4 | course version | week 20 (P12) | kubectl works with a cluster one minor version older or newer, so it is pinned next to k3s 1.35: `winget install -e --id Kubernetes.kubectl --version 1.35.4`. Docker Desktop also brings its own kubectl (1.36.1 with Docker Desktop 4.99.0), which works too |
| Helm | 4.3.2 | course version | week 20 (P12) | `winget install -e --id Helm.Helm --version 4.3.2`. The course's Helm commands work the same in Helm 3 and Helm 4 |

## GitHub Actions

Use these versions in workflow files, written as `uses: name@version`:

| Action | Version | Newest release (25 Nov 2026) |
|---|---|---|
| `actions/checkout` | `v7` | 7.0.1 |
| `actions/setup-node` | `v7` | 7.1.0 |
| `actions/cache` | `v6` | 6.1.0 |
| `actions/upload-artifact` | `v7` | 7.0.2 |
| `opentofu/setup-opentofu` | `v2` | 2.0.2 |
| `docker/setup-buildx-action` | `v4` | 4.4.1 |
| `docker/login-action` | `v4` | 4.8.0 |
| `docker/metadata-action` | `v6` | 6.2.0 |
| `docker/build-push-action` | `v7` | 7.4.0 |
| `aquasecurity/trivy-action` | `v0.36.0` (a full tag: it has no moving major tag) | 0.36.0 |

Run jobs on `runs-on: ubuntu-latest`, with `node-version: 26` in `actions/setup-node`. If you add `cache: npm`, also set `cache-dependency-path` to your project's `package-lock.json` (it is not at the repository root, so setup-node stops with `Dependencies lock file is not found`). The API tests need no database service: they start MongoDB themselves. Cache its binary with `actions/cache` on `~/.cache/mongodb-binaries`.

## npm packages

Add them with `npm install`, for example `npm install zod@4.6.7` to pin one, or `npm install --save-dev vitest@5.1.2` for a tool only your tests and checks use. The Guided starters' `package-lock.json` files pin the versions they were built with. "Tested" is the version installed on 25 November 2026 unless a note says otherwise.

### Install scripts (npm 11.20)

npm 11.20 **does not run a package's install scripts** unless your project allows them. It installs the package, skips the script and ends with `npm warn install-scripts ... (postinstall: ...)`. The two packages in this course that have one are fine without it:

- `argon2` ships a ready-built Windows x64 binary, so nothing needs to compile.
- `mongodb-memory-server`'s script only downloads MongoDB early. Without it, the **first test run** downloads MongoDB instead (about 810 MB on Windows), into `~/.cache/mongodb-binaries` when your `package.json` has the `config` below, and that run can take several minutes. To download it at install time instead, run these two commands in the project once, then commit `package.json` (npm adds an `allowScripts` entry):

  ```bash
  npm install-scripts approve mongodb-memory-server
  npm rebuild mongodb-memory-server
  ```

Both ways were checked on 25 November 2026 with npm 11.20.0 on a clean npm cache and an empty `~/.cache`.

### Node projects: P1 onwards (CLI, APIs, workers)

| Package | Tested | Used in | Notes |
|---|---|---|---|
| `typescript` | 6.0.3 | P1 onwards | **Use 6.0, not 7** (see "How the course runs TypeScript"): `npm install --save-dev typescript@6.0` |
| `@types/node` | 26.6.10 | P1 onwards | Node.js's own types for `fs`, `path` and `process` |
| `vitest` | 5.1.2 | P1 onwards | `npx vitest run` runs the tests once |
| `eslint` | 10.15.0 | P1 onwards | Its settings live in `eslint.config.js` |
| `@eslint/js` | 10.0.1 | P1 onwards | ESLint's recommended rules |
| `typescript-eslint` | 8.74.0 | P1 onwards | Accepts TypeScript `>=4.8.4 <6.1.0` |
| `prettier` | 3.10.1 | P1 onwards | `npx prettier --check .` |
| `commander` | 15.1.0 | P1 | The command line: subcommands, options and `--help` |
| `csv-parse` | 7.0.3 | P1, P3 | `import { parse } from 'csv-parse/sync'` |
| `csv-stringify` | 6.9.0 | P1 | `import { stringify } from 'csv-stringify/sync'` |
| `express` | 5.3.0 | MAP, P3 onwards | Express 5: an `async` handler that throws reaches your error handler by itself. Tutorials for Express 4 differ |
| `@types/express` | 5.0.6 | P3 onwards | |
| `mongoose` | 9.13.1 | P3 onwards | Bundles the MongoDB Node.js driver 7.9. Supports MongoDB server 6.x to 8.x |
| `mongodb` | 7.9.1 | P3 (lesson), P10 | The native driver: `MongoClient`, `bulkWrite` |
| `zod` | 4.6.7 | P3 onwards | Request validation (and the web app's forms) |
| `supertest` | 7.3.2 | P3 onwards | API tests without a port |
| `@types/supertest` | 7.2.1 | P3 onwards | |
| `mongodb-memory-server` | 11.4.0 | P3 onwards | `MongoMemoryReplSet` for the API tests. **Before you install it**, pin the server to the lab's MongoDB and keep the download in one place: `npm pkg set config.mongodbMemoryServer.version=8.0.38` and `npm pkg set config.mongodbMemoryServer.preferGlobalPath=true --json`. Then the 810 MB download happens once, into `~/.cache/mongodb-binaries` (a 78 MB `mongod` stays there), and never again after a copy-forward |
| `cors` | 2.8.6 | P4 onwards | `cors({ origin: (process.env.WEB_ORIGINS ?? 'http://localhost:5173,http://localhost:4200').split(',') })` |
| `@types/cors` | 2.8.19 | P4 onwards | |
| `argon2` | 0.45.2 | P5 | Password hashing (argon2id), ready-built for Windows x64 |
| `jose` | 6.2.18 | P5 | JSON Web Tokens (HS256 access tokens) |
| `cookie-parser` | 1.4.7 | P5 | Reads the refresh cookie |
| `@types/cookie-parser` | 1.4.10 | P5 | |
| `openid-client` | 6.9.1 | P5 | Sign in with Google (OpenID Connect, PKCE) |
| `nodemailer` | 10.6.1 | P5 | Sends email to Mailpit on `localhost:1025` |
| `@types/nodemailer` | 8.0.2 | P5 | |
| `ioredis` | 6.1.0 | P7, P9 | The Redis client. `node-redis` (`redis` 6.4.0) is the other well-known client; the course uses ioredis, which BullMQ needs |
| `bullmq` | 6.7.10 | P7 | Job queues on Redis (`maxmemory-policy noeviction`). Agenda is the MongoDB-only alternative, named in a lesson |
| `ws` | 8.23.0 | P9 | WebSockets by hand: heartbeats, reconnects, ordering. `socket.io` 4.8.4 is the Stretch rewrite |
| `@types/ws` | 8.18.2 | P9 | |
| `@aws-sdk/client-s3` | 3.1177.0 | MAP, P8, P11 | AWS SDK v3. Against Floci: `endpoint: 'http://localhost:4566'` and `forcePathStyle: true` (see [`cloudlab/aws/README.md`](cloudlab/aws/README.md)) |
| `@aws-sdk/s3-request-presigner` | 3.1177.0 | P8 | Presigned upload and download URLs |
| `@aws-sdk/client-sqs` | 3.1177.0 | P8 | |
| `@aws-sdk/client-lambda`, `@aws-sdk/client-sts`, `@aws-sdk/client-budgets` | 3.1177.0 | P8, P13 | All AWS SDK v3 packages share one version number |
| `@azure/storage-blob` | 12.34.0 | P8 | Against Azurite's connection string (see [`cloudlab/azure/README.md`](cloudlab/azure/README.md)) |
| `@azure/storage-queue` | 12.32.0 | P8 | |
| `@google-cloud/storage` | 9.0.0 | P8 | Against fake-gcs-server: `apiEndpoint: 'http://localhost:4443'` (see [`cloudlab/gcp/README.md`](cloudlab/gcp/README.md)) |
| `google-auth-library` | 11.3.4 | P8 | Its `PassThroughClient` lets `@google-cloud/storage` 9 talk to the emulator without credentials |
| `@google-cloud/pubsub` | 6.4.1 | P8 | With `PUBSUB_EMULATOR_HOST=localhost:8085` |
| `pg` | 8.23.1 | P10 | node-postgres: plain SQL with `$1` parameters, no ORM |
| `@types/pg` | 8.23.1 | P10 | |
| `pgvector` | 0.3.1 | P10 | pgvector-node: `pgvector.toSql(vector)` turns an embedding into a `vector` value for `pg` (checked 30 November 2026) |
| `@google/genai` | 3.7.0 | P10, capstone | The Gemini API. Model names and settings are in `data/railseat/ask-railseat.md`. Never set `temperature` |
| `@opentelemetry/sdk-node` | 0.302.0 | P12 | The OpenTelemetry Node SDK (checked 4 December 2026) |
| `@opentelemetry/auto-instrumentations-node` | 0.84.1 | P12 | |
| `@opentelemetry/sdk-trace` | 3.1.2 | P12 | `ConsoleSpanExporter` for `NodeSDK`'s `traceExporter`. Not `sdk-trace-base` |
| `@opentelemetry/api` | 1.10.0 | P12 | |
| `prom-client` | 15.1.3 | P12 | Prometheus metrics at `/metrics` |
| `esbuild` | 0.28.2 | P8 | Bundles the Lambda handler: `--bundle --platform=node --format=esm --target=node24 --external:@aws-sdk/*`. Install it with `-D` |
| `@redocly/cli` | 2.83.0 | P3, CP1 | Lints `openapi.yaml`: `npx @redocly/cli@2.83.0 lint openapi.yaml` |

### Web apps: P2 onwards

These come from `npm create vite@latest <folder> -- --template react-ts --no-interactive` (`create-vite` 9.3.4). The template brings its own TypeScript 7 and the `oxlint` linter.

| Package | Tested | Used in | Notes |
|---|---|---|---|
| `vite` | 8.3.8 | P2 onwards | |
| `react`, `react-dom` | 19.3.1 | P2 onwards | |
| `@vitejs/plugin-react` | 6.3.0 | P2 onwards | |
| `typescript` | 7.0.2 | P2 onwards | The template asks for `~7.0.2`. Only the web apps use TypeScript 7 |
| `oxlint` | 1.95.0 | P2 onwards | The linter in Vite's template: `npm run lint` |
| `vitest` | 5.1.2 | P2 onwards | |
| `recharts` | 3.11.1 | P2, P7 | Charts |
| `react-router` | 8.5.3 | P4 onwards | Declarative mode: `BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useSearchParams`. Needs Node.js 22.22 or newer |
| `@tanstack/react-query` | 5.108.4 | P4 onwards | |
| `zod` | 4.6.7 | P4 onwards | The same as the API |
| `tailwindcss`, `@tailwindcss/vite` | 4.3.5 | P4 onwards | Tailwind CSS 4, through its Vite plugin |
| `@playwright/test` | 1.65.1 | P4 onwards | `npx playwright install chromium` downloads the browser once |
| `leaflet` | 1.9.4 | P9 | The map. Pinned: Leaflet 2 is still in beta and not used in this course |
| `@types/leaflet` | 1.9.23 | P9 | |
| `react-leaflet` | 5.0.0 | P9 | Optional: Leaflet from React components |

### Lessons only

| Package | Version | Used in | Notes |
|---|---|---|---|
| `next` | 16.4.6 | P4 (one lesson and a Stretch task) | `npx create-next-app@16.4.6` in a scratch folder |
| `@nestjs/core`, `@nestjs/common` | 12.6.2 | CP1 (one lesson) | |
| `@nestjs/cli` | 12.0.15 | CP1 (one lesson) | `npx @nestjs/cli@12.0.15 new` in a scratch folder. NestJS needs a build step: Node's type stripping cannot run its decorators |

### Coding agents (CP3 and CP4)

| Tool | Version | Notes |
|---|---|---|
| `@anthropic-ai/claude-code` | 2.1.332 | See [`setup/coding-agent.md`](setup/coding-agent.md) |
| `@google/gemini-cli` | 0.71.1 | |
