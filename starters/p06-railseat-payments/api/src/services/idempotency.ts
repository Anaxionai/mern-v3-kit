// Idempotency keys for POST /payments/orders and refunds (task 11).

import type { ClientSession, Types } from "mongoose";

/** A reply saved under a key, sent again for a repeat. */
export type SavedReply = { statusCode: number; responseBody: unknown };

/** SHA-256 hex of the method, the path and the body (createHash from node:crypto). */
export function requestHash(
  method: string,
  path: string,
  body: unknown,
): string {
  throw new Error("TODO(task 11): write requestHash");
}

/**
 * A new key: insert its row (user, key, requestHash) and return null, so the work goes on.
 * The same hash with a saved reply: return it (the route sends it again with
 * `Idempotent-Replayed: true`). Another hash, a saved key with no reply yet, or 11000
 * from a copy running now: throw your IdempotencyConflict (409).
 */
export async function claimKey(
  user: { _id: Types.ObjectId },
  key: string,
  hash: string,
): Promise<SavedReply | null> {
  throw new Error("TODO(task 11): write claimKey");
}

/** Save the reply under the key, inside the same transaction as the work. */
export async function saveReply(
  session: ClientSession,
  user: { _id: Types.ObjectId },
  key: string,
  statusCode: number,
  body: unknown,
): Promise<void> {
  throw new Error("TODO(task 11): write saveReply");
}

/** The work failed: delete the key's row, so the client can retry with the same key. */
export async function releaseKey(
  user: { _id: Types.ObjectId },
  key: string,
): Promise<void> {
  throw new Error("TODO(task 11): write releaseKey");
}
