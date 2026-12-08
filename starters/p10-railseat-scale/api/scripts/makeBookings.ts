// Fills RailSeat's MongoDB with 1,000,000 generated bookings (task 7).
// npm run make:bookings. It uses the native driver (the mongodb package), not
// Mongoose: no Mongoose work per document, and also none of its checks, so fill
// every field your own booking schema requires.

import { MongoClient } from "mongodb";
import type { AnyBulkWriteOperation, Db, Document, ObjectId } from "mongodb";
import { MONGODB_URI } from "../src/db.ts";

const TOTAL = 1_000_000; // bookings to make, exactly
const BATCH = 10_000; // operations per bulkWrite
const DAYS = 180; // journeys on each of the 180 days before today
const USERS = 20_000; // passengers gen00000@example.com ... gen19999@example.com

/**
 * TODO(task 7): delete what an earlier run made: bookings whose PNR starts with "G"
 *   and users whose email matches /^gen\d{5}@example\.com$/. Their seats are still in
 *   the journeys' bookedSeats: empty bookedSeats on every journey dated before today,
 *   then add back the seats of the bookings left on those journeys that are not
 *   cancelled (your own P4 to P6 bookings keep their seats). Otherwise a second run
 *   books other seats, and journeys list seats nobody holds.
 */
export async function removeEarlierRun(db: Db): Promise<void> {
  throw new Error("TODO(task 7): write removeEarlierRun");
}

/**
 * TODO(task 7): insert USERS passengers gen00000@example.com ... (verified, role
 *   passenger) with the passwordHash of a P5 seed passenger such as asha@example.com,
 *   so all share its password. Return their _ids.
 */
export async function insertUsers(db: Db): Promise<ObjectId[]> {
  throw new Error("TODO(task 7): write insertUsers");
}

/**
 * TODO(task 7): for every train and each of the DAYS days before today, updateOne
 *   with upsert: true on { trainNumber, date }. Then read the journeys' _ids into a
 *   Map, with a key such as `${trainNumber}|${date}`.
 */
export async function upsertJourneys(db: Db): Promise<Map<string, ObjectId>> {
  throw new Error("TODO(task 7): write upsertJourneys");
}

/**
 * TODO(task 7): one booking document with every field your schema requires: PNR
 *   "G" + g.toString(36).toUpperCase().padStart(9, "0") for booking number g, status
 *   (about 85% confirmed, 10% cancelled, 5% pending_payment), the journey and seat
 *   ids, a passenger, the train copies, a generated user and createdAt 1 to 60 days
 *   before the journey's date.
 */
export function makeBooking(g: number): Document {
  throw new Error("TODO(task 7): write makeBooking");
}

const started = Date.now();
const client = new MongoClient(MONGODB_URI);
await client.connect();
const db = client.db();

await removeEarlierRun(db);
await insertUsers(db);
await upsertJourneys(db);

// TODO(task 7): book each journey's first free seats (skip those in bookedSeats):
//   20% of the seats on the 20 trains with the most seats (any other 20 may not
//   reach TOTAL), 2.5% on the rest, each times a random share from 0.8 to 1.2 per
//   journey (so trains' revenues rarely tie). Stop at exactly TOTAL.
//   Collect { insertOne: { document: makeBooking(g) } } operations and send each
//   full batch with bookings.bulkWrite(ops, { ordered: false }); never await one
//   insert per booking. Then add each journey's non-cancelled seats with
//   $addToSet: { bookedSeats: { $each: [...] } } (also in bulkWrite batches).
const ops: AnyBulkWriteOperation<Document>[] = [];
console.log(
  `TODO(task 7): ${ops.length} of ${TOTAL} bookings in batches of ${BATCH} (${USERS} users, ${DAYS} days)`,
);

console.log(`run time: ${((Date.now() - started) / 1000).toFixed(0)} s`);
await client.close();
