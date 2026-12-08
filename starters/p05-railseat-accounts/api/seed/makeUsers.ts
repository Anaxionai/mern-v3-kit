// The four seed users for development: npm run seed:users (task 11).
// Their password is SEED_PASSWORD from .env, never written in a file.

import { connectDb, disconnectDb } from "../src/db.ts";

const USERS = [
  { email: "asha@example.com", role: "passenger" },
  { email: "ravi@example.com", role: "passenger" },
  { email: "agent@example.com", role: "agent" },
  { email: "admin@example.com", role: "admin" },
] as const;

const password = process.env.SEED_PASSWORD;
if (!password || password.length < 10) {
  console.error("Set SEED_PASSWORD (10 or more characters) in api/.env first.");
  process.exit(1);
}

await connectDb();
// TODO(task 11): save each of USERS as a verified user with an argon2 hash of
//   `password` and its role. Make it safe to run twice: updateOne(..., { upsert: true })
//   on the email. Print one line per user.
console.log(`TODO(task 11): save ${USERS.length} users`);
await disconnectDb();
