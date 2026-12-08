// A client's Idempotency-Key and the reply it got (task 11). Collection `idempotencykeys`.

import { model, Schema } from "mongoose";

const idempotencyKeySchema = new Schema({
  // TODO(task 11): user (ref "User"), key, requestHash, statusCode and responseBody
  //   (Schema.Types.Mixed; both empty until the work is done).
});

// TODO(task 11): a unique index on { user: 1, key: 1 }.

export const IdempotencyKey = model("IdempotencyKey", idempotencyKeySchema);
