// Runs before every test file (vitest.config.ts, setupFiles).
// You switch its parts on as the tasks need them: remove the // in front of
// the lines of a TODO block when you reach that task.
//
// From task 10 the tests need the lab's Redis (the core profile). They use
// database 1 (vitest.config.ts), so they never wipe your app's data.
// From task 11 they also start a real MongoDB in memory as a one-node replica
// set, so change streams and transactions work. The first run downloads
// MongoDB once (about 810 MB) into ~/.cache/mongodb-binaries; package.json's
// "config" chooses the version (the lab's). STARTER.md says more.

// import { MongoMemoryReplSet } from "mongodb-memory-server"; // TODO(task 11)
// import mongoose from "mongoose"; // TODO(task 11)
// import { afterAll, beforeAll, beforeEach } from "vitest"; // TODO(task 10)
// import { Point } from "../api/src/models/point.ts"; // TODO(task 16)
// import { Rider } from "../api/src/models/rider.ts"; // TODO(task 16)
// import { redis } from "../api/src/redis.ts"; // TODO(task 10)

// let replSet: MongoMemoryReplSet; // TODO(task 11)

// TODO(task 11): start the in-memory replica set and connect Mongoose to it.
// beforeAll(async () => {
//   replSet = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: "wiredTiger" } });
//   await mongoose.connect(replSet.getUri("tiffintrack_test"));
//   // TODO(task 16): build the indexes and the time series collection first.
//   await Rider.init();
//   await Point.init();
// });

// TODO(task 10): start every test from an empty Redis database.
// beforeEach(async () => {
//   await redis.flushdb();
//   // TODO(task 11): and from empty collections. A time series collection
//   // brings system.* collections, which cannot be written: skip them.
//   const collections = await mongoose.connection.db!.collections();
//   await Promise.all(
//     collections
//       .filter((collection) => !collection.collectionName.startsWith("system."))
//       .map((collection) => collection.deleteMany({})),
//   );
// });

// TODO(task 10): close the connections at the end.
// afterAll(async () => {
//   redis.disconnect();
//   await mongoose.disconnect(); // TODO(task 11)
//   await replSet?.stop(); // TODO(task 11)
// });

export {};
