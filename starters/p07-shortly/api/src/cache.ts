// Cache-aside for redirects (task 20): Redis first, MongoDB on a miss.
// The rate limiter (task 21) and the analytics routes (task 25) use this client too.

import { Redis } from "ioredis";
import { config } from "./config.ts";

/**
 * The Redis client. commandTimeout makes a command to a dead Redis fail after half a
 * second, and maxRetriesPerRequest: 1 stops ioredis from retrying it, so a redirect
 * falls back to MongoDB quickly.
 */
export const redis = new Redis(config.REDIS_URL, {
  commandTimeout: 500,
  maxRetriesPerRequest: 1,
});

/**
 * The target url of a short code, or null when the code is unknown or has expired.
 *
 * - If config.CACHE_ENABLED is false, read MongoDB only.
 * - Else GET link:<code>: on a hit, return it. On a miss, read MongoDB, then
 *   SET link:<code> <url> EX <ttl>, where ttl is config.CACHE_TTL_SECONDS but never
 *   past the link's expiresAt.
 * - Wrap every Redis call in try/catch: log a warning and carry on with MongoDB, so a
 *   cache outage slows redirects instead of breaking them.
 */
export async function getTarget(code: string): Promise<string | null> {
  throw new Error(`TODO(task 20): look up ${code} in Redis, then in MongoDB`);
}
