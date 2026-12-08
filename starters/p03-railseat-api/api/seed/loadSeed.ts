// Load the kit's RailSeat CSV files into MongoDB (task 9).
//
//   npm run seed -- ~/mern-v3-kit/data/railseat
//
// The CSV files and their columns are explained in the kit's data/railseat/README.md.

import { connectDb, disconnectDb } from "../src/db.ts";

const folder = process.argv[2];
if (!folder) {
  console.error(
    "Give the folder of the CSV files: npm run seed -- ~/mern-v3-kit/data/railseat",
  );
  process.exit(1);
}

await connectDb();
try {
  // TODO(task 9): for each model, await Model.init(), so its indexes exist,
  //   then empty it with deleteMany({}), so the seed can run twice. Call them
  //   model by model: a loop over [Station, Train, Journey, Booking] fails tsc.
  // TODO(task 9): read stations.csv, trains.csv, schedules.csv and coaches.csv
  //   from `folder` with csv-parse, as you read CSV files in PaisaLens.
  // TODO(task 9): insert the stations, then the trains: stops sorted by stop_seq,
  //   coaches with one { number } seat per seat, and totalSeats. Keep an empty
  //   arrival or departure as null (not left out), or "$stops.arrival" in the
  //   task 10 search skips that stop and $arrayElemAt picks the wrong time.
  // TODO(task 9): insert one journey per train for each of the next 60 days, with
  //   date as "YYYY-MM-DD" text (d.toLocaleDateString("en-CA")) and empty bookedSeats.
  // TODO(task 9): log how many documents each collection holds.
  throw new Error("TODO(task 9): write the seed script");
} finally {
  await disconnectDb();
}
