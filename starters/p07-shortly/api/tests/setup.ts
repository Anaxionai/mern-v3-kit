// Runs before every test file (vitest.config.ts, setupFiles).
// It starts a real MongoDB in memory as a one-node replica set, connects Mongoose
// to it, and stops it at the end. The tests never touch the lab's database.
//
// MongoDB comes from ~/.cache/mongodb-binaries (downloaded in P3); package.json's
// "config" chooses the version, the lab's. STARTER.md says more.

import { MongoMemoryReplSet } from "mongodb-memory-server";
import mongoose from "mongoose";
import { afterAll, beforeAll, beforeEach } from "vitest";
import { Link } from "../src/models/link.ts";

let replSet: MongoMemoryReplSet;

beforeAll(async () => {
  replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: "wiredTiger" },
  });
  await mongoose.connect(replSet.getUri("shortly_test"));
  // Build the indexes before any test, so MongoDB can refuse a duplicate code (task 9).
  await Link.init();
});

beforeEach(async () => {
  // Start every test from an empty database.
  const collections = await mongoose.connection.db!.collections();
  await Promise.all(collections.map((collection) => collection.deleteMany({})));
  // TODO(task 20): also empty the test Redis with redis.flushdb() (redis from
  //   ../src/cache.ts), so every test starts with an empty cache and a full bucket.
});

afterAll(async () => {
  await mongoose.disconnect();
  await replSet?.stop();
  // TODO(task 20): redis.disconnect(), so the test run can end.
});
