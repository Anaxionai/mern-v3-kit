# MERN-V3 course kit

This is the course kit for **MERN-V3, the MERN Stack track (MongoDB, Express, React & Node)**, a 28-week course.
It holds what your tasks need beyond your own code: the laptop setup guide, a cloud lab that runs on your laptop, practice data, small tools, MockPay, the Guided starters, the weekly problem sessions, the capstone briefs and the optional exam packs.
Your task briefs link to files in this kit.

## Get the kit

Run this once, in Git Bash, in week 2 (the Launchpad task "Finish the laptop, part 1"):

```bash
cd ~ && git clone https://github.com/Anaxionai/mern-v3-kit.git
```

This makes the folder `~/mern-v3-kit`, which is `C:\Users\<your name>\mern-v3-kit` on Windows.
Keep it next to your course repository, never inside it.

Check it: `ls ~/mern-v3-kit` lists `README.md`, `VERSIONS.md`, `setup`, `cloudlab` and the other folders below.

If you took MERN-ESS (the 9-week Essentials course), keep `~/mern-ess-kit` too: the two kits live side by side. Their cloud labs have different Compose project names (`cloudlab` and `jslab`), but they use the same ports, so run only one lab at a time.

## Update the kit

When a task says "Run `git pull` in your copy of the course kit", run:

```bash
cd ~/mern-v3-kit
git pull
```

Do not change the kit's files. Copy a file into your own repository first, then change your copy.
If `git pull` says your local changes would be overwritten, run `git restore .` in the kit folder. It undoes your changes to the kit's files. Then run `git pull` again.

Every command in the kit's READMEs is written for **Git Bash**. [`setup/windows.md`](setup/windows.md) sets it up.

## The course in one table

| Weeks | Module | What you build | Kit folders it uses |
|---|---|---|---|
| 1–2 | LP Launchpad | Your page on the internet, first programs in JavaScript, a ready laptop | `setup/`, `try-it.md` |
| 3–4 | MAP The map | Every layer of a real product, at a high level | `cloudlab/`, `data/public-apis.md`, `data/sample-db/`, `data/railseat/travel-rules.md` |
| 5–6 | P1 PaisaLens | A command-line tool in Node.js and TypeScript for a UPI bank statement | `data/upi/`, `starters/p01-paisalens/` |
| 7 | P2 Match Centre | A live IPL scoreboard in React | `tools/cricket-replay/`, `starters/p02-matchcentre/` |
| 8 | P3 RailSeat API | An Express and MongoDB booking API with no double booking | `cloudlab/` (`mongo`), `data/railseat/`, `starters/p03-railseat-api/` |
| 9 | P4 RailSeat web | The React front end: search, pick a seat, book | `starters/p04-railseat-web/` |
| 10 | P5 RailSeat accounts | Sign-in, roles and who may do what | `cloudlab/` (`mongo`, Mailpit), `starters/p05-railseat-accounts/` |
| 11 | P6 RailSeat payments | Checkout, webhooks and refunds | `mockpay/`, `starters/p06-railseat-payments/` |
| 12–13 | P7 Shortly | A URL shortener that takes 1,000 requests a second | `cloudlab/` (`core`), `starters/p07-shortly/` |
| 14–15 | P8 ReelPipe | A reels upload pipeline on four clouds | `cloudlab/` (`aws`, `azure`, `gcp`), `starters/p08-reelpipe/` |
| 16–17 | P9 TiffinTrack | Live food-delivery tracking on a map | `cloudlab/` (`core`), `starters/p09-tiffintrack/` |
| 18 | P10 RailSeat at scale | Fast queries, a SQL reporting store, answers with sources | `cloudlab/` (`mongo`, `sql`), `data/railseat/`, `starters/p10-railseat-scale/` |
| 19 | P11 Shortly ships itself | CI/CD and infrastructure as code | `cloudlab/` (`aws`), `starters/p11-shortly-pipeline/` |
| 20–21 | P12 TiffinTrack on Kubernetes | k3d, Helm and observability | `cloudlab/k3d/`, `starters/p12-tiffintrack-k8s/` |
| 22 | P13 Shortly goes live | An incident drill, a real deploy and the bill | `cloudlab/` (`drill`), `cloudlab/budget/`, `starters/p13-shortly-live/` |
| 23 | CP1 Capstone 1 | Choose, plan and design your own product | `capstone/` |
| 24–25 | CP2 Capstone 2 | Build its core (chat AI only) | `capstone/`, `cloudlab/` |
| 26–27 | CP3 Capstone 3 | Extend it with a coding agent | `setup/coding-agent.md` |
| 28 | CP4 Capstone 4 | Ship it, defend it, get ready to be hired | `setup/coding-agent.md`, `cloudlab/budget/` |
| 5–27 | Problem sessions | One interview problem session a week | `problem-sessions/` |
| after 28 | Exam packs (optional) | AWS Cloud Practitioner or Azure Fundamentals | `exam-packs/` |

## What is in the kit

| Path | What it is | Used in |
|---|---|---|
| `README.md` | This file | the whole course |
| `LICENSE`, `.gitattributes`, `.gitignore` | The MIT licence, LF line endings for every text file, and the local files Git ignores | the whole course |
| `VERSIONS.md` | The version of every tool, image and library the course uses, and how the course runs TypeScript | the whole course |
| `setup/windows.md` | Windows laptop setup in Git Bash: VS Code, Node.js 26 LTS and npm, Docker Desktop (WSL 2), `.wslconfig`, the `MSYS_NO_PATHCONV=1` rule, and the later tools with the week each is first needed | weeks 1–2 |
| `setup/wslconfig.example` | A `.wslconfig` that caps WSL 2 and Docker at 4 GB of memory | week 2 |
| `setup/coding-agent.md` | Setting up a free coding agent, using it safely, and the `AGENT_LOG.md` format | CP3, CP4 |
| `try-it.md` | Free sites where you practise each new idea in the browser | learn cards |
| `cloudlab/` | The cloud lab: one Docker Compose file (project `jslab`) with seven profiles: `mongo`, `core`, `sql`, `aws`, `azure`, `gcp`, `drill`. Its README has every port and connection string. Guides for Floci (`aws/`), Azurite (`azure/`), the Google Cloud emulators (`gcp/`), k3d (`k3d/`) and a $5 budget (`budget/`) | week 3 onwards |
| `data/` | Free public APIs, the sample stations database, the UPI statement generator, RailSeat's seed data, travel rules and the Ask RailSeat guide | MAP, P1, P3, P4, P10 |
| `tools/cricket-replay/` | `replay.mjs`: replays a real IPL match ball by ball as a live feed on port 8765 | P2 |
| `mockpay/` | MockPay, the course's mock payment gateway, on port 9090 | P6 |
| `starters/` | The Guided starters: a starting point for each project, for students on the Guided level | P1 to P13 |
| `problem-sessions/` | The weekly interview problems in TypeScript, with tests | weeks 5 to 27 |
| `capstone/` | How the capstone works, four product briefs and the plan template | CP1 to CP4 |
| `exam-packs/` | Optional certification study packs | after the course |

## Running the kit's scripts

- **Node.js scripts** (`tools/cricket-replay/replay.mjs`, `cloudlab/gcp/make-signing-key.mjs`) need no packages: `node <file>` in their folder.
- **`data/upi` and `data/railseat`** hold small Python generators. You do not install Python: Docker Desktop runs them in the official `python:3.12-alpine` image, with one command that each folder's README gives, for example:

  ```bash
  cd ~/mern-v3-kit/data/upi
  MSYS_NO_PATHCONV=1 docker run --rm -v "$PWD":/work -w /work python:3.12-alpine python make_statement.py --student <your student id> --months 6 --out statement.csv
  ```

- **The cloud lab** runs in Docker Desktop: `cd ~/mern-v3-kit/cloudlab`, then `docker compose --profile <profile> up -d --wait`. See [`cloudlab/README.md`](cloudlab/README.md).

## Line endings

The kit's `.gitattributes` file makes Git check out every text file with LF line endings, on Windows too.
Shell scripts and data files then work in Git Bash and inside Linux containers, and Prettier does not report every line as changed. Do not convert them to CRLF.

## Licence and attribution

- **The kit's code** is under the MIT licence: see [`LICENSE`](LICENSE). That covers the scripts, tests, starters and configuration files written for the kit, unless a folder says otherwise.
- **Made-up data.** The UPI statements and RailSeat's trains and timetables are made up by the kit, and you may use them freely. The people, small shops and employers in the statements are invented. Real company names, such as Swiggy or Netflix, appear only to make the data look real. RailSeat, Shortly, ReelPipe, TiffinTrack and MockPay are training products: they have no link with Indian Railways, IRCTC or any real payment gateway.
- **Station facts.** Station codes, names, cities, states and zones are public facts. The coordinates, platform counts and opening years come from English Wikipedia, read in November 2026. The kit uses those facts, not Wikipedia's text.
- **Cricket data.** `tools/cricket-replay` downloads ball-by-ball data from [Cricsheet](https://cricsheet.org), which makes it available under the [Open Data Commons Attribution License 1.0](https://opendatacommons.org/licenses/by/1-0/). The kit itself holds no Cricsheet data: its test match is made up. Any public page that shows Cricsheet data must say so, for example: *Ball-by-ball data from Cricsheet (cricsheet.org), licensed under ODC-By 1.0.*
- **Public APIs** in `data/public-apis.md` each have their own terms; that file lists the ones that ask for credit.
- **Tools and images.** The tools, npm packages and Docker images the course uses keep their own licences.
  - MongoDB's server is under the Server Side Public License (SSPL), which allows running it for your own app, as this course does.
  - Redis 8 is offered under three licences (RSALv2, SSPLv1 or AGPLv3). Running it on your laptop or behind your own app, as this course does, is allowed under each of them. Read [`VERSIONS.md`](VERSIONS.md) before you offer Redis itself as a service to others.
  - Floci, Azurite, fake-gcs-server, the Google Cloud CLI emulators, Toxiproxy, PostgreSQL and pgvector are open source.
  - Docker Desktop is free under the Personal plan for individual learning. It is also free for small businesses with fewer than 250 employees and less than $10 million in yearly revenue.
- Company and product names belong to their owners.
