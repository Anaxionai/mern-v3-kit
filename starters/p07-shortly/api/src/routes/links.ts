// Shortly's routes. Requests and answers are JSON in snake_case
// (short_url, expires_at, created_at, per_day); the model's fields are camelCase.
//
// Express tries routes in the order they are declared, so GET /:code comes last:
// otherwise it would take "healthz" or "links" as a short code.

import { Router } from "express";

export const linksRouter = Router();

// TODO(task 8): a Zod schema for the body, { url }, with z.url({ protocol: /^https?$/ }).
// TODO(task 9): add expires_in_days: an optional whole number from 1 to 365.

// POST /links { url, expires_in_days? } -> 201 { code, short_url, url, expires_at }
linksRouter.post("/links", async (req, res) => {
  // TODO(task 8): parse the body, save a Link with newCode() (codes.ts), answer 201 with
  //   code, short_url (http://localhost:3000/<code> for now) and url.
  // TODO(task 9): try up to 3 codes: when Link.create throws an error with code 11000, make a
  //   new code and try again; after 3 failures let the error through. Set expiresAt from
  //   expires_in_days and answer expires_at (null when the link never expires).
  // TODO(task 12): short_url starts with config.PUBLIC_BASE_URL.
  // TODO(task 21): put the rateLimit middleware (ratelimit.ts) in front of this route only.
  throw new Error("TODO(task 8): create a short link");
});

// GET /healthz -> 200 { status: "ok" } when MongoDB answers a ping.
linksRouter.get("/healthz", async (_req, res) => {
  // TODO(task 8): ping the database (mongoose.connection.db.admin().ping()), then answer.
  //   Compose's health check (task 11) and P11's smoke test call this route.
  throw new Error("TODO(task 8): ping the database");
});

// GET /links/:code/stats -> 200 { code, url, clicks, created_at, expires_at, per_day } or 404 { error }
linksRouter.get("/links/:code/stats", async (req, res) => {
  // TODO(task 8): find the link; 404 { error } if unknown; else code, url, clicks and created_at.
  // TODO(task 9): add expires_at (null when it never expires).
  // TODO(task 25): add per_day, [{ day, clicks }] from HGETALL clicks:<code>, sorted by day,
  //   with each count turned into a number.
  throw new Error(`TODO(task 8): the stats of ${req.params.code}`);
});

// GET /stats/top?limit=10 -> 200 [{ code, url, clicks }], the most clicked first
linksRouter.get("/stats/top", async (req, res) => {
  // TODO(task 25): ZRANGE top:links 0 <limit - 1> REV WITHSCORES, then each link's url from MongoDB.
  throw new Error("TODO(task 25): the top links");
});

// PATCH /links/:code { url } with the header X-Admin-Token -> 200 { code, url }, 403 or 404
linksRouter.patch("/links/:code", async (req, res) => {
  // TODO(task 20): answer 403 { error } unless config.ADMIN_TOKEN is set and the X-Admin-Token
  //   header matches it: compare with timingSafeEqual (node:crypto), after checking that both
  //   have the same length. Then update the url, and DEL link:<code> from the cache.
  throw new Error(`TODO(task 20): change the target of ${req.params.code}`);
});

// GET /:code -> 302 to the link's url, or 404 { error }
linksRouter.get("/:code", async (req, res) => {
  // TODO(task 8): find the link; 404 { error } if unknown; else $inc its clicks and
  //   res.redirect(302, url).
  // TODO(task 9): 404 also when expiresAt is in the past (the TTL monitor may not have run yet).
  // TODO(task 20): read the target with getTarget(code) from cache.ts.
  // TODO(task 22): instead of $inc, call sendClick({ code, ts: Date.now() }) (queue.ts) before
  //   the redirect, without waiting for it.
  // TODO(task 24): add visitor: visitorId(req.ip ?? "") (visitors.ts) to the click.
  throw new Error(`TODO(task 8): redirect ${req.params.code}`);
});
