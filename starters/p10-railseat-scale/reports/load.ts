// The nightly copy: MongoDB -> PostgreSQL (task 10). npm run load
// Reads MONGODB_URI and DATABASE_URL from reports/.env.

import { MongoClient } from "mongodb";
import pg from "pg";

const BATCH = 1000; // rows per INSERT; keep rows x columns under 65,535 parameters

const mongo = new MongoClient(
  process.env.MONGODB_URI ??
    "mongodb://localhost:27017/railseat?replicaSet=rs0",
);
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

/**
 * The VALUES list for `rows` rows of `cols` columns, as $n parameters:
 * placeholders(2, 3) is "($1, $2, $3), ($4, $5, $6)". Values never go into the SQL text.
 */
export function placeholders(rows: number, cols: number): string {
  throw new Error("TODO(task 10): write placeholders");
}

/**
 * One batch in one transaction on one client from pool.connect(): BEGIN, one
 * INSERT ... VALUES <placeholders> ON CONFLICT (...) DO UPDATE ..., COMMIT;
 * ROLLBACK on an error; release() in finally.
 */
export async function insertBatch(
  table: string,
  columns: string[],
  onConflict: string,
  rows: unknown[][],
): Promise<void> {
  throw new Error("TODO(task 10): write insertBatch");
}

await mongo.connect();
const db = mongo.db();
// TODO(task 10): copy stations, trains, journeys, then bookings (parents first): read
//   each collection with for await, turn each document into a row, insert every
//   BATCH rows with insertBatch. travel_class comes from the train's coach,
//   fare_paise from your P6 fares. Print each table's count.
console.log(`TODO(task 10): copy ${db.databaseName} into PostgreSQL`);
await mongo.close();
await pool.end();
