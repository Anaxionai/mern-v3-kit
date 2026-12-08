// One-time tokens: email verification, password reset and refresh tokens.
// Only the SHA-256 hash of a token is stored, never the token itself.
// Mongoose names the collection `authtokens`.

import { model, Schema } from "mongoose";

const authTokenSchema = new Schema({
  // TODO(task 7): user (an ObjectId with ref "User"), purpose (an enum: verify,
  //   reset, refresh), tokenHash (required, unique), expiresAt (a date with a TTL
  //   index: index: { expireAfterSeconds: 0 }) and usedAt (a date, default null).
});

export const AuthToken = model("AuthToken", authTokenSchema);
