# Shortly pipeline add-on (P11, Guided level)

An add-on: new files for your own `shortly/` folder, with the same paths. It never replaces
a file you already have. Every piece of the pipeline is yours to write: the files hold the
structure and `TODO(task NN)` markers, where NN is the task number in module 13.

## What is included
- `.github/workflows/ci.yml`: the workflow skeleton. Five jobs (`api`, `e2e`, `image`, `infra`,
  `deploy-staging`) with their triggers, names and TODOs, but no steps. Each job ends with a
  step that fails on purpose until you replace it. `image`, `infra` and `deploy-staging` start
  switched off (`if: false`).
- `scripts/smoke.sh`: the smoke test skeleton (task 14), saved with LF line endings, and
  `scripts/.gitattributes`, which keeps every `.sh` file LF when Git checks it out on Windows.
- `infra/main.tf`, `variables.tf`, `outputs.tf`: OpenTofu outlines (task 12).
- `infra/oidc-trust-policy.json`: the trust policy outline (task 13).
- `web/tests/e2e/analytics.spec.ts`: the outline of task 9's browser test. The web part: see
  `web/STARTER-WEB.md`.

## Add it (task 9)
In Git Bash, in task 9's folder, after you copy your `shortly/` folder in:
```bash
git -C ~/mern-v3-kit pull
cp -r ~/mern-v3-kit/starters/p11-shortly-pipeline/{.github,scripts,infra} shortly/
ROOT="$(git rev-parse --show-toplevel)"
mkdir -p "$ROOT/.github/workflows"
cp shortly/.github/workflows/ci.yml "$ROOT/.github/workflows/shortly-ci.yml"
```
None of these files exists in `shortly/` before P11, so nothing of yours is replaced.
Keep the two workflow copies identical after every change (step 8 of task 9).
From task 10 on, the copy-forward adds `--exclude=.terraform` (task 12 makes a folder of
several hundred MB in `infra/`):
```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist --exclude=.terraform -cf - shortly | tar -xf -
```

## Run it
```bash
act pull_request --rm -W .github/workflows/shortly-ci.yml   # from the repository root
bash scripts/smoke.sh                                        # from shortly/, with the stack up
```
As shipped, `api` and `e2e` fail with "TODO(task 9) ..." and the other jobs are skipped.

## Lines to add to your own files
- Task 9, `.env.example`: the Redis line stays `REDIS_URL=redis://localhost:6379`.
  `api/vitest.config.ts` sets the tests' own `REDIS_URL` (database 1 on the same address), so
  the workflow's Redis service on 6379 is the one the tests use.
- Task 10, `api/package.json`: run `npm version 1.0.0 --no-git-tag-version --allow-same-version` in `api/`
  (`npm init` already wrote 1.0.0; without the last option npm stops with `Version not changed`).
- Task 12, `shortly/.gitignore` (create it if it does not exist): add these four lines.
  ```
  .terraform/
  *.tfstate
  *.tfstate.*
  *.tfplan
  ```
- Task 14, `compose.yaml` (step 1): add the `image:` lines below. Build the image once, in
  `api`, and let `worker` reuse it. If both services have `build:` and the same `image:`,
  Docker Desktop can stop with `image "...shortly-api:dev": already exists`, because both
  builds write the same name at once.
  ```yaml
    api:
      build: .
      image: ${SHORTLY_IMAGE:-shortly-api:dev}
    worker:
      image: ${SHORTLY_IMAGE:-shortly-api:dev}
      pull_policy: never        # built by api; `docker compose pull` fetches it once, for api
  ```
  Keep the rest of each service as it is (`worker` loses only its `build:` line).

## Your TODOs
| Task | File | What you write |
|---|---|---|
| 9 | `.github/workflows/ci.yml` | `paths:`, `working-directory`, the `api` job (Redis service, cache, checks), the `e2e` job |
| 9 | `web/tests/e2e/analytics.spec.ts` | the browser test (see `web/STARTER-WEB.md`) |
| 10 | `.github/workflows/ci.yml` | the `image` job: `needs`, permissions, version and name, login, build, push rules |
| 11 | `.github/workflows/ci.yml` | the Trivy step in `image`, before any push |
| 12 | `infra/main.tf`, `variables.tf`, `outputs.tf` | the provider, the five resources, the variables, the outputs |
| 13 | `infra/main.tf`, `.github/workflows/ci.yml` | keys out of the provider; the `infra` job |
| 13 | `infra/oidc-trust-policy.json` | your account id, and the `aud` and `sub` conditions |
| 14 | `.github/workflows/ci.yml`, `scripts/smoke.sh` | `workflow_dispatch`, the `if:` on `api`, `e2e` and `image`, `deploy-staging` and its condition, the smoke test |

No TODO for task 15: the wrap-up writes `shortly/README.md` and `EXPLAIN.md`.

## What you still write yourself
Every step of every job, the smoke test, all the OpenTofu code and the trust policy
conditions. Also `evidence.md` and `AI_LOG.md` in each task folder, and the two-copy upkeep.

## act notes (act 0.2.98, Docker Desktop, Windows)
- The first `act` run asks which image to use: choose Medium (`catthehacker/ubuntu:act-latest`).
- Add `--rm` to every act command, so a failed job does not leave its containers running.
- Stop the lab first (`docker compose --profile core down` in the kit's `cloudlab/`): the `api`
  job's Redis service wants port 6379, and task 13's Floci service wants 4566.
- The `e2e` job runs `docker compose` on your own Docker, as project `shortly`, so it replaces
  your local stack. Run `docker compose down` in your `shortly/` folder before and after it.
- act ignores `paths:` and `branches:` filters, so it runs every job for the event you give it.
  `act -j e2e` runs one job only.
- The first `e2e` run downloads Node, the system packages and Chromium (about 1 GB) inside the
  job container, and `--rm` throws them away afterwards: use a good network for it.
- With plain `act`, `actions/cache` prints `Failed to restore ... EHOSTUNREACH` and carries on:
  act's cache server listens on your laptop's network address, which the job container inside
  Docker Desktop cannot reach. The job still passes; it only downloads MongoDB again. To make
  the cache work, add these three options to the act command (Windows may ask once to allow act
  through the firewall):
  `--cache-server-addr 0.0.0.0 --cache-server-port 34567 --cache-server-external-url http://host.docker.internal:34567`
- In `smoke.sh`, `BASE_URL` changes the address for one run, such as
  `BASE_URL=http://localhost:8081 bash scripts/smoke.sh`.

## Windows notes
- `scripts/smoke.sh` must keep LF line endings. If bash says `$'\r': command not found`,
  open it in VS Code, click CRLF in the status bar, choose LF and save.
- The Trivy command names paths inside a container. In the workflow that is fine. To try it
  in Git Bash, put `MSYS_NO_PATHCONV=1` in front of `docker run`.
