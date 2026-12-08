// A token bucket per IP address, kept in Redis (task 21), so every API container
// shares it. It guards POST /links only.

import type { NextFunction, Request, Response } from "express";

// TODO(task 21): the Lua script. KEYS[1] is rl:<ip>; ARGV holds now (seconds), the burst and
//   the tokens per minute. Read the hash fields tokens and ts with HMGET (a missing field is
//   false: use `tonumber(state[1]) or burst`), add (now - ts) * perMinute / 60 tokens, cap at
//   the burst, take one token if at least one is left, save tokens and ts with HSET, set an
//   EXPIRE, and return { allowed (1 or 0), seconds to wait }. Lua lists start at 1.

/**
 * Takes one token from the bucket of ip at time now (seconds, may have a fraction).
 * Runs the script with redis.eval(script, 1, `rl:${ip}`, now, burst, perMinute)
 * (redis from cache.ts; burst and perMinute from config), so two requests can never
 * take the same last token.
 * Returns allowed, and retryAfter: whole seconds until a token is back (0 when allowed).
 */
export async function takeToken(
  ip: string,
  now: number,
): Promise<{ allowed: boolean; retryAfter: number }> {
  throw new Error(`TODO(task 21): take a token for ${ip} at ${now}`);
}

/**
 * Express middleware: takeToken(req.ip, Date.now() / 1000). When allowed, call next().
 * When refused, answer 429 { error } with a Retry-After header in whole seconds.
 */
export async function rateLimit(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  throw new Error("TODO(task 21): refuse a client that has no token left");
}
