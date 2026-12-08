// The connection to MongoDB, shared by the server, the worker and the profile script.
// The tests connect to their own in-memory MongoDB instead (tests/setup.ts).

import mongoose from "mongoose";

/** The lab's replica set. Set MONGODB_URI to use another. */
// TODO(task 12): take the address from config.MONGODB_URI (config.ts) instead of process.env.
export const MONGODB_URI =
  process.env.MONGODB_URI ?? "mongodb://localhost:27017/shortly?replicaSet=rs0";

/** Connect Mongoose once. A wrong address fails after 10 seconds, not 30. */
export async function connectDb(uri: string = MONGODB_URI): Promise<void> {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
}

/** Close the connection, so a script can end. */
export async function disconnectDb(): Promise<void> {
  await mongoose.disconnect();
}
