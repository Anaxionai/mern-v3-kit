# Cloud lab

The cloud lab runs the course's databases and cloud services on your laptop, in Docker Desktop. Nothing here costs money, and nothing leaves your laptop.

It is one Compose file, `docker-compose.yml`, with seven profiles (named groups of services). You start only the profile your task needs. Four of the services are emulators (programs that imitate a cloud service on your laptop): Floci, Azurite, fake-gcs-server and the Pub/Sub emulator.

The Compose project is called **`jslab`**, so every container is named `jslab-<service>-1`, for example `jslab-mongo-1`.

## Before you start

- Docker Desktop is running, with the WSL 2 backend. [`../setup/windows.md`](../setup/windows.md) shows how to install it.
- You use Git Bash in the VS Code terminal for every command.
- Go to this folder first. Every command in this file runs from here:

```bash
cd ~/mern-v3-kit/cloudlab
docker compose version
```

The second command prints `Docker Compose version v...`. If it prints an error, start Docker Desktop and wait until it says "Engine running".

## The seven profiles

| Profile | What it starts | Containers | Used in |
|---|---|---|---|
| `mongo` | MongoDB 8.0 as a one-node replica set `rs0`, and Mailpit | `jslab-mongo-1`, `jslab-mailpit-1` | the map weeks, P3 to P6, P10, the capstone |
| `core` | everything in `mongo`, plus Redis 8 | `jslab-mongo-1`, `jslab-mailpit-1`, `jslab-redis-1` | the map weeks, P7, P9 |
| `sql` | PostgreSQL 16 with pgvector | `jslab-postgres-1` | the map weeks, P10 |
| `aws` | Floci, a local AWS (S3, SQS, Lambda, IAM, STS, Budgets) | `jslab-floci-1` | the map weeks, P8, P11, P13 |
| `azure` | Azurite, the Azure Storage emulator | `jslab-azurite-1` | P8 |
| `gcp` | fake-gcs-server (Cloud Storage) and the Pub/Sub emulator | `jslab-gcs-1`, `jslab-pubsub-1` | P8 |
| `drill` | Toxiproxy, which puts faults between your app and the `core` databases | `jslab-toxiproxy-1` | P13 |

Kubernetes is not a profile. It runs in k3d: see [`k3d/README.md`](k3d/README.md).

Nothing in the lab uses port 3000, 5173 or 4200: those are for your own API and web apps.

## Start a profile

```bash
docker compose --profile mongo up -d --wait
```

`--wait` waits until every service of the profile is healthy, then returns. Use the profile your task names:

| Profile | Start command |
|---|---|
| `mongo` | `docker compose --profile mongo up -d --wait` |
| `core` | `docker compose --profile core up -d --wait` |
| `sql` | `docker compose --profile sql up -d --wait` |
| `aws` | `docker compose --profile aws up -d --wait` |
| `azure` | `docker compose --profile azure up -d --wait` |
| `gcp` | `docker compose --profile gcp up -d --wait` |
| `drill` | `docker compose --profile core --profile drill up -d --wait` (Toxiproxy sits in front of the `core` databases) |

**Two profiles together.** P10 needs MongoDB and PostgreSQL at the same time. Name both profiles:

```bash
docker compose --profile mongo --profile sql up -d --wait
```

P10 runs the `mongo` and `sql` profiles together; on an 8 GB laptop, stop every other profile and close other apps first. Idle, the two need about 170 MB together (MongoDB 120 MB, PostgreSQL 36 MB, Mailpit 13 MB, measured on 25 November 2026); MongoDB grows towards its 0.5 GB cache while P10 loads a million bookings. Stop them with the same two profiles: `docker compose --profile mongo --profile sql down`.

The first start of each profile downloads its images once. On a slow connection this can take 10 minutes (the `gcp` profile's Pub/Sub image is the biggest).

Check that it runs:

```bash
docker compose --profile mongo ps
```

Every line should say `Up` and `(healthy)`.

## Stop the lab

| To stop | Command |
|---|---|
| One profile, keeping its data | `docker compose --profile mongo down` |
| One service inside a profile | `docker compose --profile core stop redis` |
| The same service again | `docker compose --profile core start redis` |
| Everything in the lab | `docker compose --profile "*" down` |

Always name a profile. `docker compose down` on its own stops nothing here, because every service belongs to a profile.

The message `Network jslab_default  Resource is still in use` is normal. It means another profile is still running.

The service names for `stop` and `start` are `mongo`, `mailpit`, `redis`, `postgres`, `floci`, `azurite`, `gcs`, `pubsub` and `toxiproxy`.

## Reset a profile (delete its data)

```bash
docker compose --profile mongo down -v
```

The `-v` flag deletes the profile's volumes (storage that Docker keeps between runs). The next `up` starts empty, and for `mongo` makes the replica set again by itself.

| Service | Keeps data after `down`? |
|---|---|
| MongoDB | Yes, in the volumes `mongo-data` (your databases) and `mongo-config` (the replica set's settings) |
| Redis, PostgreSQL | Yes, in `redis-data` and `postgres-data` |
| Floci | Yes: buckets, queues, functions and budgets, in `floci-data` |
| Azurite, fake-gcs-server | Yes, in `azurite-data` and `gcs-data` |
| Mailpit, the Pub/Sub emulator | No. Create your topics and subscriptions again after each start |
| Toxiproxy | No. It reads `toxiproxy.json` again at each start |

To empty one MongoDB database and keep the rest: `docker exec jslab-mongo-1 mongosh railseat --quiet --eval "db.dropDatabase()"`.

## MongoDB: the replica set

**Why a replica set?** MongoDB runs a transaction (several changes that succeed or fail together), and a change stream (a live feed of changes), only on a replica set. A real replica set has three servers that copy each other's data. One server is enough on a laptop: it is the set's only member and always its primary (the member that takes writes).

The lab starts the set by itself, so you never type `rs.initiate()`. The health check runs every 5 seconds: the first time, it sees that no set exists and runs `rs.initiate()` with one member, `localhost:27017`. `mongo` says `(healthy)` only when this server is the primary.

Check it:

```bash
docker exec jslab-mongo-1 mongosh --quiet --eval "rs.status().ok"
docker exec jslab-mongo-1 mongosh --quiet --eval "rs.status().members.map(m => m.name + ' ' + m.stateStr)"
```

The first prints `1`. The second prints `[ 'localhost:27017 PRIMARY' ]`.

### Open a MongoDB shell

```bash
docker exec -it jslab-mongo-1 mongosh railseat
```

The prompt becomes `rs0 [direct: primary] railseat>`. Try `show collections`. Leave with `exit`.
Run this in VS Code's terminal. In the separate Git Bash window, `-it` can fail with `the input device is not a TTY`; then put `winpty` at the front.

The map weeks load practice data into a database called `sample` (see `../data/sample-db/README.md`): `docker exec -it jslab-mongo-1 mongosh sample`.

### The connection string

| From | Connection string |
|---|---|
| Your Node app or tests on the laptop | `mongodb://localhost:27017/railseat?replicaSet=rs0` |
| MongoDB Compass or the VS Code MongoDB extension | the same string |
| Your own container (your own Compose file) | `mongodb://host.docker.internal:27017/railseat?directConnection=true` (see "Reaching the lab from your own containers") |
| Through Toxiproxy (`drill` profile) | `mongodb://localhost:17017/railseat?directConnection=true` |

- `railseat` after the `/` is the **database name**. MongoDB makes a database the first time you write to it. Each product uses its own name: `shortly`, `tiffintrack`, your capstone's name. Your API's tests use none of these: they start their own MongoDB in memory (`mongodb-memory-server`).
- `replicaSet=rs0` tells the driver to join the set `rs0` and send writes to its primary. Transactions and change streams need it.
- `directConnection=true` tells the driver to talk only to the one server you named. Use it whenever you reach MongoDB by another address than `localhost:27017`: the set tells every client that its member is `localhost:27017`, and with `replicaSet=rs0` the driver would go there instead. Transactions still work, because that one server is the primary.
- The lab has **no user and no password**. It listens only on your laptop, and its data is practice data. Never run a database without a password on a real server.

Put the string in your project's `.env` file as `MONGODB_URI=...`, never in your code. Commit a `.env.example` with the same line.

## Ports and connection strings

These passwords work only on your laptop. Never use them on a real server.

| Service | Profile | Address from your laptop | User and password |
|---|---|---|---|
| MongoDB 8.0 | `mongo`, `core` | `mongodb://localhost:27017/<database>?replicaSet=rs0` | none |
| Mailpit SMTP | `mongo`, `core` | `localhost:1025` | any user name and password, or none; no TLS |
| Mailpit web page | `mongo`, `core` | http://localhost:8025 | none |
| Redis 8 | `core` | `redis://localhost:6379/0` | none |
| PostgreSQL 16 + pgvector | `sql` | `postgresql://railseat:railseat@localhost:5432/railseat` | user `railseat`, password `railseat`, database `railseat` |
| Floci (AWS) | `aws` | http://localhost:4566 | keys `test` / `test`, region `ap-south-1`; see [`aws/README.md`](aws/README.md) |
| Azurite Blob, Queue, Table | `azure` | http://127.0.0.1:10000, 10001, 10002 | the connection string in [`azure/README.md`](azure/README.md) |
| fake-gcs-server | `gcp` | http://localhost:4443 | none; see [`gcp/README.md`](gcp/README.md) |
| Pub/Sub emulator | `gcp` | `localhost:8085` | none |
| Toxiproxy API | `drill` | http://localhost:8474 | none |
| MongoDB through Toxiproxy | `drill` | `mongodb://localhost:17017/<database>?directConnection=true` | none |
| Redis through Toxiproxy | `drill` | `redis://localhost:16379/0` | none |

**PostgreSQL** from the shell inside its container, with no password prompt:

```bash
docker exec -it jslab-postgres-1 psql -U railseat -d railseat
```

pgvector is installed but not switched on. Switch it on once in each database: `CREATE EXTENSION IF NOT EXISTS vector;`.

**Redis** from the shell inside its container: `docker exec -it jslab-redis-1 redis-cli`, then `PING` (it answers `PONG`). The lab starts Redis with `maxmemory-policy noeviction`, which BullMQ (P7) needs: Redis never throws away a queued job to save memory.

## RAM advice for 8 GB laptops

Run one profile at a time, and stop each profile when its task is done. Your editor, browser and own apps need memory too. The one exception: P10 runs the `mongo` and `sql` profiles together; on an 8 GB laptop, stop every other profile and close other apps first. Idle, the two need about 170 MB together (MongoDB 120 MB, PostgreSQL 36 MB, Mailpit 13 MB, measured on 25 November 2026); MongoDB grows towards its 0.5 GB cache while P10 loads a million bookings.

Memory use measured on 25 November 2026 with the services idle:

| What runs | About |
|---|---|
| `mongo` | 140 MB (MongoDB 120 MB, Mailpit 20 MB); MongoDB's cache can grow to 0.5 GB under load (`--wiredTigerCacheSizeGB 0.5`) |
| `core` | 150 MB (`mongo` plus Redis) |
| `sql` | 40 to 60 MB |
| `mongo` and `sql` together (P10) | 170 MB |
| `aws` | 90 MB at the start, about 360 MB after some use, plus up to 128 MB for each Lambda function while it runs |
| `azure` | 120 MB |
| `gcp` | 250 to 460 MB (the Pub/Sub emulator 225 to 410 MB, fake-gcs-server 15 to 45 MB) |
| `drill` | 13 MB, plus `core` |
| A k3d cluster (see `k3d/README.md`) | 800 MB or more |

In P8 you may run `aws`, `azure` and `gcp` together for one test suite: about 1 GB, so stop `core` and `mongo` first.

Before you start k3d, stop the whole lab with `docker compose --profile "*" down`.

- Check live use with `docker stats --no-stream`.
- Docker Desktop's total memory is capped in `.wslconfig` (see `../setup/windows.md`).
- Your API's tests start one more MongoDB in memory while they run (about 150 MB), then stop it.

## Reaching the lab from your own containers

Inside a container, `localhost` is the container itself, not your laptop. Use `host.docker.internal`, and add this to the service in your own `compose.yaml`:

```yaml
    extra_hosts:
      - "host.docker.internal:host-gateway"
```

For example, a worker container reaches Floci at `http://host.docker.internal:4566`, Redis at `redis://host.docker.internal:6379` and MongoDB at `mongodb://host.docker.internal:27017/railseat?directConnection=true`.

From P7 on, your product's own Compose file usually starts its own MongoDB and Redis instead. Stop the lab first if your file publishes the same ports (27017, 6379, 8474).

## The drill profile: Toxiproxy

Toxiproxy (a proxy that can add faults) sits between a client and a database. `toxiproxy.json` defines two proxies, with the same names and ports as in Shortly (P13): `mongo` (port 17017, to `jslab-mongo-1`) and `redis` (port 16379, to `jslab-redis-1`).

```bash
docker compose --profile core --profile drill up -d --wait
curl -s http://localhost:8474/version
curl -s http://localhost:8474/proxies
```

Add a 500 ms delay to every Redis reply that goes through the proxy:

```bash
curl -s -X POST http://localhost:8474/proxies/redis/toxics -H "Content-Type: application/json" -d '{"name":"slow_redis","type":"latency","stream":"downstream","attributes":{"latency":500}}'
```

A command through `localhost:16379` now takes half a second, and one through `localhost:6379` does not. Remove the delay, or reset every proxy:

```bash
curl -s -X DELETE http://localhost:8474/proxies/redis/toxics/slow_redis
curl -s -X POST http://localhost:8474/reset
```

MongoDB through the proxy needs `directConnection=true` (see "The connection string").

In P13, Shortly runs its own Toxiproxy on port 8474. Stop the lab's copy first: `docker compose --profile core --profile drill down`.

## Git Bash and paths inside containers

Git Bash changes any argument that starts with `/` into a Windows path. That breaks a Docker command that names a path inside a container. Put `MSYS_NO_PATHCONV=1` in front of that one command:

```bash
MSYS_NO_PATHCONV=1 docker exec jslab-mongo-1 ls /data/db
```

Commands with no such path need nothing extra, for example `docker compose --profile mongo ps`. Never `export` the variable for the whole terminal: it breaks other commands.

## Troubleshooting

- **`port is already allocated`** or **`address already in use`**: another program uses that port. Find it with `docker ps --format "table {{.Names}}\t{{.Ports}}"`.
  - **27017**: a MongoDB installed on Windows. Stop the `MongoDB` service in the Windows Services app (or ask your mentor). It can also be the Essentials kit's lab (`cloudlab-mongo-1`): stop it in that kit's `cloudlab/` folder (such as `~/mern-ess-kit/cloudlab` or `~/mean-ess-kit/cloudlab`) with `docker compose --profile mongo down`.
  - **6379**: a Redis from your own project's Compose file (P7, P9): run `docker compose down` in that project's folder.
  - **5432**: a PostgreSQL installed on Windows: stop it in the Windows Services app.
  - **8474**: Shortly's own Toxiproxy (P13).
- **A service stays `(health: starting)` or says `unhealthy`**: read its last log lines, for example `docker compose --profile mongo logs --tail 30 mongo`. For MongoDB, run the check by hand: `docker exec jslab-mongo-1 mongosh --quiet --eval "rs.status().ok"`. If the replica set is broken, reset the profile with `down -v`.
- **`MongoServerSelectionError`** or **`connect ECONNREFUSED 127.0.0.1:27017`** from your app: the lab is not running, or not healthy yet. Run `docker compose --profile mongo ps`.
- **`getaddrinfo ENOTFOUND` with a name such as `mongo`**: your connection string names a container. From the laptop, use `localhost`.
- **`Transaction numbers are only allowed on a replica set member or mongos`**: the string has no `replicaSet=rs0` (or `directConnection=true`), or you started your own MongoDB without `--replSet`.
- **PostgreSQL rejects the password `railseat`**: the password is set only when the volume is first made. Reset it with `docker compose --profile sql down -v`. This deletes the data.
- **`type "vector" does not exist`**: run `CREATE EXTENSION IF NOT EXISTS vector;` in your database.
- **`docker compose down` did nothing**: name the profile, or use `--profile "*"`.
- **The laptop is slow**: run `docker stats --no-stream` and stop the profiles you are not using.
- **`Cannot connect to the Docker daemon`**: start Docker Desktop and wait until it says "Engine running".

## Image versions

The images are pinned in `docker-compose.yml`, and listed in the kit's [`VERSIONS.md`](../VERSIONS.md):

| Service | Image |
|---|---|
| MongoDB | `mongo:8.0.38` (it includes `mongosh`, `mongoimport` and `mongoexport`) |
| Mailpit | `axllent/mailpit:v1.34.0` |
| Redis | `redis:8.12.0-alpine` |
| PostgreSQL | `pgvector/pgvector:0.8.7-pg16` |
| Floci | `floci/floci:2.5.0` |
| Azurite | `mcr.microsoft.com/azure-storage/azurite:3.38.0` |
| fake-gcs-server | `fsouza/fake-gcs-server:1.56.1` |
| Pub/Sub emulator | `gcr.io/google.com/cloudsdktool/google-cloud-cli:594.0.1-emulators` |
| Toxiproxy | `ghcr.io/shopify/toxiproxy:2.13.0` |
