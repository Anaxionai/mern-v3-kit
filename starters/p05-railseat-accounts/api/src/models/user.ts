// A RailSeat account. Mongoose names the collection `users`.

import { model, Schema } from "mongoose";

const userSchema = new Schema({
  // TODO(task 7): email (required, unique, lowercase), passwordHash (required),
  //   role (an enum: passenger, agent, admin; default passenger), emailVerified
  //   (default false) and createdAt (default Date.now).
  // TODO(task 14): failedLogins (a number, default 0) and lockedUntil (a date).
  // TODO(task 15): googleSub (unique, sparse: true), and make passwordHash optional:
  //   an account made by Sign in with Google has no password.
});

export const User = model("User", userSchema);

/** One user document, as User.findOne() returns it. */
export type UserDoc = InstanceType<typeof User>;
