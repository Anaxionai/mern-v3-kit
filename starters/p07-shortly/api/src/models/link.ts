// The Link model: one short link, in the collection "links".

import { Schema, model } from "mongoose";

const linkSchema = new Schema({
  // TODO(task 8): the fields, in camelCase:
  //   code (a required string), url (a required string), clicks (a number, default 0),
  //   createdAt (a date, default Date.now) and expiresAt (an optional date).
});

// TODO(task 9): a unique index on code, and a TTL index on expiresAt with
//   expireAfterSeconds: 0, so MongoDB deletes a link once its expiresAt has passed.

export const Link = model("Link", linkSchema);
