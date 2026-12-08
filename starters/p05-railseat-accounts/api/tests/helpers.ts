// Helpers for the P5 tests: users and tokens without going through the API.

import type { UserDoc } from "../src/models/user.ts";

export type Role = "passenger" | "agent" | "admin";

/** A verified user with an argon2 hash of `password` (your hashPassword). */
export async function createUser(
  email: string,
  password: string,
  role: Role = "passenger",
): Promise<UserDoc> {
  throw new Error("TODO(task 8): write createUser");
}

/** An access token for this user, as login would give (your signAccess). */
export async function tokenFor(user: UserDoc): Promise<string> {
  throw new Error("TODO(task 11): write tokenFor");
}
