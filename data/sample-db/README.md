# Sample database: 40 Indian railway stations

This folder holds the same 40 real Indian railway stations twice:

| File | What it is | Where it goes |
|---|---|---|
| `stations.json` | One MongoDB collection, `stations`: one document per station | the cloud lab's MongoDB (profile `mongo`), database **`sample`** |
| `stations.sql` | One PostgreSQL table, `stations`: one row per station | the cloud lab's PostgreSQL (profile `sql`), database `railseat` |

You use them in the map weeks for your first MongoDB queries, and to ask two of the same questions again in SQL.
They are practice data only: RailSeat, from P3 on, has its own `railseat` database and its own seed data (`data/railseat/`).

## One document

```json
{
  "code": "NDLS",
  "name": "New Delhi",
  "city": "New Delhi",
  "state": "Delhi",
  "zone": "NR",
  "platforms": 16,
  "openedYear": 1926,
  "location": { "lat": 28.6428, "lng": 77.2191 }
}
```

| Field | Type | Meaning | Example |
|---|---|---|---|
| `code` | string | The Indian Railways station code: unique | `"NDLS"` |
| `name` | string | The station's name | `"New Delhi"` |
| `city` | string | The city the station serves | `"New Delhi"` |
| `state` | string | The state or union territory | `"Delhi"` |
| `zone` | string | The railway zone, as a short code | `"NR"` |
| `platforms` | number | The number of platforms | `16` |
| `openedYear` | number | The year the station opened | `1926` |
| `location` | embedded document | Latitude (`lat`, north) and longitude (`lng`, east), in degrees | `{ "lat": 28.6428, "lng": 77.2191 }` |

`location` is an **embedded document**: a document inside a document. Reach its fields with a dot and quotes, such as `{ "location.lat": { $gt: 25 } }`.
MongoDB adds an `_id` (an `ObjectId`) to every document when you import the file.

## The same station as a table row

`stations.sql` makes this table and fills it with the same 40 stations:

| Column | Type | Same as the document's |
|---|---|---|
| `code` | `VARCHAR(5)`, primary key | `code` |
| `name` | `TEXT` | `name` |
| `state` | `TEXT` | `state` |
| `zone` | `VARCHAR(5)` | `zone` |
| `platforms` | `INTEGER` | `platforms` |
| `opened_year` | `INTEGER` | `openedYear` |

Two differences are on purpose. JavaScript names are written in camelCase (`openedYear`), SQL column names in snake_case (`opened_year`).
And the table has no `city` and no `location`: a SQL table has a fixed set of columns, while a document can carry an embedded document.
Every value that both files have is the same, so the same question gives the same stations in both databases.

The zone codes:

| Code | Zone | Code | Zone | Code | Zone |
|---|---|---|---|---|---|
| `NR` | Northern | `NER` | North Eastern | `NFR` | Northeast Frontier |
| `ER` | Eastern | `SER` | South Eastern | `ECR` | East Central |
| `ECoR` | East Coast | `NCR` | North Central | `NWR` | North Western |
| `WCR` | West Central | `WR` | Western | `CR` | Central |
| `SECR` | South East Central | `SR` | Southern | `SWR` | South Western |
| `SCR` | South Central | `SCoR` | South Coast | | |

The codes, names, cities, states and zones are real.
The platform counts, opening years and coordinates come from each station's English Wikipedia page, read in November 2026.
Stations change over time, so treat the numbers as practice data, not as travel information.

## Load the JSON into MongoDB

Run every command in Git Bash, with Docker Desktop running. The cloud lab's MongoDB has no user and no password. `mongoimport` is a tool inside the MongoDB container, so you install nothing.

**1. Start the cloud lab's `mongo` profile:**

```bash
cd ~/mern-v3-kit/cloudlab
docker compose --profile mongo up -d
docker compose --profile mongo ps
```

Wait until the `mongo` line says `(healthy)`. The container is named `jslab-mongo-1`.

**2. Import the file.** Use one of these two ways.

Copy the file into the container first, then import it there. Stay in the `cloudlab` folder:

```bash
MSYS_NO_PATHCONV=1 docker cp ../data/sample-db/stations.json jslab-mongo-1:/tmp/stations.json
MSYS_NO_PATHCONV=1 docker exec jslab-mongo-1 mongoimport --db sample --collection stations --jsonArray --drop --file /tmp/stations.json
```

`MSYS_NO_PATHCONV=1` stops Git Bash from rewriting `/tmp/stations.json` into a Windows path, such as `C:/Users/you/AppData/Local/Temp/stations.json`.
Without it, `mongoimport` says it cannot open the file.

Or in one command: `docker exec -i` passes the file to `mongoimport` through its input, so no path goes into the container:

```bash
docker exec -i jslab-mongo-1 mongoimport --db sample --collection stations --jsonArray --drop < ../data/sample-db/stations.json
```

What the options mean:

| Option | Meaning |
|---|---|
| `--db sample` | The database. MongoDB makes it on the first write. |
| `--collection stations` | The collection to fill |
| `--jsonArray` | The file is one JSON array of documents, `[ {...}, {...} ]` |
| `--drop` | Delete the collection first, so running the command twice never gives 80 documents |

Both ways end with:

```text
40 document(s) imported successfully. 0 document(s) failed to import.
```

**3. Check it:**

```bash
docker exec jslab-mongo-1 mongosh sample --quiet --eval "db.stations.countDocuments()"
```

The count is 40.

**4. Open `mongosh` to type your own queries:**

```bash
docker exec -it jslab-mongo-1 mongosh sample
```

The prompt ends with `sample>`. Try these, then leave with `exit`:

```js
db.stations.findOne({ code: "NDLS" })
db.stations.find({ zone: "NR" }, { _id: 0, code: 1, name: 1 })
db.stations.countDocuments({ platforms: { $gte: 10 } })
```

Run this in VS Code's terminal. In the separate Git Bash window, `-it` can fail with `the input device is not a TTY`; then put `winpty` at the front: `winpty docker exec -it jslab-mongo-1 mongosh sample`.

To start again, run the import in step 2 again: `--drop` empties the collection first, so you get the 40 documents back as they were.
The data stay in the lab's MongoDB volume when you stop the lab with `docker compose --profile mongo down`. Only `down -v` deletes them.

## Load the SQL into PostgreSQL

The cloud lab's PostgreSQL runs in the `sql` profile: user, password and database `railseat`, container `jslab-postgres-1`, port 5432.

**1. Start the `sql` profile** (stop the `mongo` profile first if your laptop has 8 GB of memory):

```bash
cd ~/mern-v3-kit/cloudlab
docker compose --profile sql up -d
docker compose --profile sql ps
```

Wait until the `postgres` line says `(healthy)`.

**2. Load the file.** `docker exec -i` passes the file to `psql` through its input, so no path goes into the container and no `MSYS_NO_PATHCONV` is needed:

```bash
docker exec -i jslab-postgres-1 psql -U railseat -d railseat < ../data/sample-db/stations.sql
```

It prints:

```text
CREATE TABLE
INSERT 0 40
```

You can run it again: the second time it also prints `NOTICE:  relation "stations" already exists, skipping`, then `INSERT 0 0`, and the table keeps its 40 rows.

**3. Open `psql` to type your own queries:**

```bash
docker exec -it jslab-postgres-1 psql -U railseat -d railseat
```

The prompt is `railseat=#`. End every query with `;`. Try these, then leave with `\q`:

```sql
SELECT count(*) FROM stations;
SELECT code, name, platforms FROM stations WHERE zone = 'NR' ORDER BY platforms DESC;
```

Text needs single quotes (`'NR'`); double quotes mean a column name.
If `psql` says the database system is starting up, wait 10 seconds and run the command again.

To start again with an empty table: `docker exec jslab-postgres-1 psql -U railseat -d railseat -c "DROP TABLE stations;"`, then load the file again.

## Before RailSeat: nothing to remove

The stations live in the `sample` database in MongoDB, and RailSeat uses its own `railseat` database, so your RailSeat seed script starts from empty collections.
In PostgreSQL, P10 builds its own report tables in the `railseat` database. If you still have this practice `stations` table then, drop it first (the command above), so your own `stations` table can have the columns you choose.
