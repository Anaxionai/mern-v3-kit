# Your personal capstone

In the last six weeks of the course you build your own product. You plan it in week 23, and your mentor approves the plan. The portal then turns it into your own tasks for weeks 24 to 28. You reuse code from your projects, and in the second half a coding agent works with you.

## The six weeks

| Week | Module | What happens | Gate |
|---|---|---|---|
| 23 | CP1: plan and design | Learn cards (one is on NestJS), then your plan, one part per task. A plan review with your mentor. | |
| 24 and 25 | CP2: build the core | Your generated tasks for milestone M1. Chat AI may help; coding agents may not. | |
| 26 and 27 | CP3: extend it with a coding agent | Your generated tasks for milestone M2. A coding agent helps in the tasks that say so. | G8 at the end of week 27 |
| 28 | CP4: ship it and defend it | Your generated tasks for M3: a load test and a real deploy. Your CV and two mock interviews. | G9, the final defence |

## How it works, step by step

### 1. Choose a brief or pitch your own idea

Read the four briefs and pick one:

| Brief | The product | Its hard rule |
|---|---|---|
| [ClinicDesk](briefs/clinicdesk.md) | Appointments, a live token queue and fees for a neighbourhood clinic | One booking per clinic slot |
| [Marketplace](briefs/marketplace.md) | An online market where local makers sell to buyers in their city | Never sell more items than the stock |
| [Course platform](briefs/course-platform.md) | Video courses, payments and quizzes for a coaching institute | One enrolment per learner per course, and only a paid one opens lessons |
| [Shared expenses](briefs/shared-expenses.md) | Shared bills and balances for flatmates and friends on a trip | A settle-up clears a debt exactly once |

Each brief has one **hard rule**: something that must never break, even when two requests arrive at the same moment. It is your capstone's version of RailSeat's "one seat, one booking" from P3. Your data model names the index, conditional update or transaction that enforces it, and a test proves it.

You may pitch your own idea instead, if it passes these five tests:

- It fits five weeks at about 20 hours a week, with 10 to 15 stories.
- It uses all six required parts (below).
- It has a hard rule you can name and test.
- It needs no idea the course has not taught, or at most three that a learn card can teach in an hour each.
- It needs no real personal data, no real money and no data copied from a website that does not allow it.

Your mentor tells you early if a pitch is too big.

### 2. Fill in your plan

Copy [`plan-template/PLAN.md`](plan-template/PLAN.md) to `capstone/PLAN.md` in your task folder. Each CP1 task fills one part:

| Part of `PLAN.md` | CP1 task |
|---|---|
| `## Product` and the first draft of `## Required parts` | 7, "Choose a brief or pitch your own idea" |
| `## Users and stories`: 10 to 15 stories with Given, When, Then criteria | 8, "Write 10–15 user stories with acceptance criteria" |
| `## Data model`: collections, a Mermaid diagram, example documents, indexes, the hard rule, and stories to collections | 9, "Design the documents and indexes" |
| `## API contract`, with the full contract in `capstone/openapi.yaml` | 10, "Write the API contract in OpenAPI" |
| `## Architecture`, with `### Context` and `### Containers` | 11, "Draw C4 context and container diagrams" |
| `## Decisions`: three records, the first `capstone/docs/adr/0001-express-or-nestjs.md` | 12, "Write three decision records, one on Express or NestJS" |
| `## Cost`: AWS and one other cloud, a month | 13, "Estimate the monthly cost on two clouds" |
| `## Milestones` and the finished `## Required parts` | 14, "Split the work into milestones and submit the plan" |

Start your contract from [`plan-template/openapi.yaml`](plan-template/openapi.yaml). It already passes the linter, so every error you see later comes from your own changes:

```bash
npx --yes @redocly/cli lint capstone/openapi.yaml
```

It must print `Your API description is valid`. One warning, that the server URL points to localhost, is expected.

Keep every heading of `PLAN.md` exactly as it is, and add no new `##` or `###` headings: the tool that writes your tasks finds each part by its heading. The six parts of `## Data model` sit under bold labels, not headings, for the same reason.

Your plan has three milestones, one for each module. Each has a budget of hours, which leaves room for the module's course tasks and its wrap-up. Do not plan more than about 20 hours a week:

| Milestone | Weeks | Budget | What goes in it |
|---|---|---|---|
| M1 Core | 24 and 25 | about 34 hours | Sign-in and roles, the Must stories, your payments-or-uploads part, the hard rule with its test, and tests for the core flows |
| M2 Extend | 26 and 27 | about 28 hours | The features you build with a coding agent, your live-updates-or-AI part, Kubernetes, the pipeline with infrastructure as code, and observability |
| M3 Ship | 28 | about 10 hours | The load test, the budget alarm and the real deploy, and the cost report |

### 3. Decide: Express or NestJS

Your first decision record, `capstone/docs/adr/0001-express-or-nestjs.md`, chooses the framework for your capstone API. You built every API in the course with Express 5, and you met NestJS in the CP1 card "Frameworks with structure: NestJS modules, controllers and dependency injection". Either choice passes. What matters is that the reason fits your plan and the record names what the choice costs.

| | Express 5 | NestJS |
|---|---|---|
| Your parts bin | RailSeat's sign-in, roles and payments and Shortly's Compose stack drop in as they are | The Express routers and middleware from RailSeat and Shortly move into Nest controllers, providers and guards: count that time in M1 |
| Running TypeScript | Node runs your `.ts` files directly (type stripping), as in every project | Nest needs a build step. Node's type stripping cannot run decorators: `node src/app.service.ts` stops with `SyntaxError: Invalid or unexpected token` at `@Injectable()`. You run `npm run build` (or `npm run start:dev`), and your Dockerfile and pipeline build first |
| Structure | You choose the folders; you have used the three-file layout (`app.ts`, `server.ts`, `db.ts`) since P3 | Modules, controllers and providers are fixed, and dependency injection wires them; larger teams find their way around faster |
| Tests | Vitest and supertest against `app`, as in every project | Vitest with Nest's testing module (`Test.createTestingModule`); each test module must provide every dependency of the class it tests |

If you work at the Guided level, Express is the better choice: everything you reuse already works with it. If you choose NestJS, scaffold with the flags from the CP1 card (`--no-observe --skip-skills --no-interactive`), keep MongoDB through Mongoose, and keep the error body `{ "error": "..." }` and the status codes from your contract.

### 4. Your mentor approves the plan

In week 23 you have a plan review session with your mentor. Find it on Calendar and answer Going. You walk through your plan in five minutes, and your mentor checks these things:

- the scope fits five weeks;
- every required part is used by a feature;
- the data model and the API contract agree, every index serves a query, and the hard rule has its index or transaction;
- the Express-or-NestJS record names its cost;
- the cost estimate is reasonable;
- nothing in the plan needs an idea the course has not taught, without a plan for learning it.

Write every note in `capstone/PLAN-REVIEW.md` and change the plan to match. Your mentor then approves the plan, or sends it back with notes and a date for the next review.

### 5. Your tasks are generated

After approval, AxPlanner (the tool that writes capstone tasks) reads the approved `capstone/PLAN.md` in the folder of your plan-review task, CP1 task 15, "Plan review with your mentor; the portal then generates your tasks". Keep the plan up to date there. AxPlanner writes tasks of 1 to 3 hours for CP2, CP3 and CP4, and your mentor checks them before you see them.

- Your tasks appear on your board after the course tasks of each module. In CP2 they come after the module's first card, numbered from #02, and each one says "Assigned to you".
- Each one has a brief and a "What AxReview checks" list, like every other task, and AxReview grades it the same way. Read that list, and the task's "Files to hand in", before you write any code.
- If a task needs an idea the course never taught, a learn card comes before it.
- Your product lives in a `capstone/` folder inside each task folder. Each task tells you to copy it forward from the task before (see "Where your files go").

For now, a staff member creates your tasks with a script. The portal sends you one notification and one email for each task: about 30 at once. Your mentor tells you before it happens.

### 6. Re-planning

Plans change. If a feature is too big or a part does not work, talk to your mentor, usually at your Friday demo. If you agree a change:

- you update `capstone/PLAN.md` in your current task folder;
- only tasks you have not started are swapped for new ones;
- tasks you have started stay on your record, with your work and their reviews;
- a change cannot drop a required part or the hard rule, and each milestone must still fit its hours.

## The six required parts

Every capstone has all six. For the two "or" parts, you choose one option.

| Required part | What it means in your product | Where you learnt it |
|---|---|---|
| Sign-in and roles | Sign-up and sign-in, at least two roles, and checks that a user sees only what they own | RailSeat accounts (P5) |
| Payments or uploads | Payments through MockPay with signed webhooks and a ledger, or files uploaded straight to object storage with presigned URLs | RailSeat payments (P6) or ReelPipe (P8) |
| Live updates or a small AI answer feature | Updates that appear without a refresh, through WebSockets and Redis pub/sub, or answers to questions about your own documents, with citations | TiffinTrack (P9) or Ask RailSeat (P10) |
| Tests and a pipeline with infrastructure as code | Unit, API and end-to-end tests in a GitHub Actions pipeline, and OpenTofu that creates at least one resource on the cloud lab | Shortly ships (P11) |
| Containers and Kubernetes | A Compose stack on your laptop, with MongoDB as a one-node replica set, and a Helm chart that runs the product on k3d | Shortly (P7) and TiffinTrack on Kubernetes (P12) |
| Observability, a real deploy and a cost report | Traces, metrics, a dashboard and one alert. One deploy to AWS behind a $5 budget alarm: a server created with OpenTofu and served over HTTPS, torn down the same day. A report of the real cost. | TiffinTrack on Kubernetes (P12) and Shortly live (P13) |

Reuse your own code from these projects: it is your parts bin. Copying another student's code is not reuse.

## The AI rules

| Tool | When | What to record |
|---|---|---|
| AxTutor | Every week | Nothing. It teaches; it never writes your code. |
| Chat AI, such as ChatGPT, Claude or Gemini | CP1 and CP2 (weeks 23 to 25), and later for questions | Each use in `AI_LOG.md` in the task folder: what you asked, what it said, what you kept, what you changed and what was wrong |
| A coding agent (an AI tool that edits your files and runs commands), the one your centre provides | CP3 and CP4 only (weeks 26 to 28), and only in tasks that say so | Each change in `AGENT_LOG.md` in the task folder, in six parts |

[`setup/coding-agent.md`](../setup/coding-agent.md) shows how to install and sign in to the coding agent, how to ask it for a plan only, and the safe loop: commit first, write the spec, check the plan, accept one small diff, read it, run the tests yourself, and keep it or undo it with `git restore .`.

Each `AGENT_LOG.md` entry has the six parts the CP3 card "Working with a coding agent: spec, plan, small diff, review and test" teaches:

```markdown
## 2027-06-29: bill photos, change 2 of 3 (the presigned upload route)

- **Spec:** capstone/docs/specs/receipts.md, change 2: `POST /groups/:groupId/expenses/:expenseId/receipt`; test in tests/receipts.test.ts; no new packages.
- **Plan:** one route and one test. I added the 10 MB limit, which its plan left out.
- **Diff:** 2 files changed, 48 insertions(+), 1 deletion(-).
- **Kept:** the route and its membership check.
- **Rejected:** a new npm package it added for dates; I used `Intl.DateTimeFormat` instead.
- **Tested:** `npm test` in capstone/api: Tests 41 passed (41) (I ran it myself); one upload by hand on Floci.
```

Every module's log has at least one Rejected line with a reason. A log where nothing was ever rejected usually means the diffs were not read.

Three rules have no exceptions:

- No coding agent before CP3.
- No AI for gate answers or for your defence answers.
- You must be able to explain every line of your product. The G9 defence may ask about any line.

## Where your files go

Inside `capstone/`, copied forward from task to task:

- `PLAN.md`, `PLAN-REVIEW.md`, `openapi.yaml` and `docs/adr/0001-express-or-nestjs.md` onwards;
- `api/`, `web/`, `compose.yaml`, `infra/`, `helm/`, `ops/` and `docs/`.

In the task folder itself, outside `capstone/`:

- `evidence.md`: pasted command output, such as test runs, under a heading per command;
- `AI_LOG.md` (CP1 and CP2) and `AGENT_LOG.md` (CP3 and CP4);
- in CP4: `cv-lines.md`, `mock-technical.md` and `mock-system-design.md`.

AxReview reads only the task's own folder, so copy `capstone/` forward every time a task tells you to. Use the `tar` line from P1, with `--exclude=.terraform` added as in P11, never `cp -r`: from CP2 on, `capstone/` holds `node_modules/` folders with tens of thousands of files, and from CP3 on `capstone/infra/.terraform/` holds hundreds of MB of OpenTofu providers that `tofu init` downloads again. Run it in the new task's folder:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist --exclude=.terraform -cf - capstone | tar -xf -
```

Then run `npm install` in `capstone/api/` and in your web app's folder (`capstone/web/`), because `node_modules/` was left behind, and `tofu init` in `capstone/infra/` before your next `tofu` command.

Your first generated task copies from the plan-review task in module 16, which is in another module folder. From that task's folder, the line is:

```bash
tar -C ../../module-16-capstone-1-plan-and-design/task-15-plan-review-with-your-mentor-the-portal --exclude=node_modules --exclude=dist --exclude=.terraform -cf - capstone | tar -xf -
```

That copy holds only your plan files, so there is no `capstone/api/` or web app to run `npm install` in yet: your first task creates them, and you run `npm install` in each once its `package.json` is there. The task drawer shows each task's folder under "Put this task in", if you need to check a name.

## Every week

- **Demos:** each week from week 24 to week 28 you show one story working end to end at a demo session with your mentor. It is on a Friday, or earlier in a gate week. Find it on Calendar and answer Going.
- **Gates:** G8 at the end of week 27 checks your build and your agent work. G9 in week 28 is the final defence: you walk through your deploy and explain any line of your code. Your last generated task, "Prepare and give the final demo and defence", writes `DEFENCE.md` in its task folder: an architecture walkthrough, three measured numbers with where each comes from, and your answers to five likely questions, written without AI. Bring it to G9.
- **Help:** each task's "Stuck?" lines, AxTutor, and your mentor's office hours.
