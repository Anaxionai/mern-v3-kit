// The TiffinTrack API: the Express app without a port, so tests can use it
// with supertest. server.ts starts it.

import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { z, ZodError } from "zod";
import { HttpError } from "./errors.ts";

/**
 * One GPS point, as the simulator sends it to POST /riders/:id/points.
 * TODO(task 8): an integer seq, lat from -90 to 90, lng from -180 to 180,
 *   and ts as an ISO date-time text (z.iso.datetime()).
 */
export const pointIn = z.object({});

export const app = express();
app.use(express.json());

app.post("/riders/:id/points", async (req, res) => {
  // TODO(task 8): parse the body with pointIn and answer 202 { accepted: true }.
  // TODO(task 9): publish the point as JSON to the Redis channel rider:<id>
  //   ({ type: "point", rider_id, seq, lat, lng, ts }), with redis from ./redis.ts.
  // TODO(task 10): only for a new point (isNewPoint in ./points.ts); an old or
  //   repeated one gets 202 { accepted: false } and is not published.
  //   Keep the newest point of each rider in the hash riders:latest.
  // TODO(task 16): store each new point and upsert the rider (storePoint).
  throw new Error("TODO(task 8): write POST /riders/:id/points");
});

app.post("/orders", async (req, res) => {
  // TODO(task 11): create an order (status placed, the first timeline entry)
  //   and answer 201 { id, status, timeline }.
  // TODO(task 16): items, restaurant, deliverTo and rider in the body.
  // TODO(task 20): make the id first, claim the nearest free rider within
  //   5 km (try the 5 nearest in order), or answer 409 { error: "No free rider nearby" }.
  throw new Error("TODO(task 11): write POST /orders");
});

app.get("/orders/:id", async (req, res) => {
  // TODO(task 11): 200 { id, status, timeline }, or 404 for an unknown or malformed id.
  // TODO(task 21): add distance_m and eta_minutes.
  throw new Error("TODO(task 11): write GET /orders/:id");
});

app.post("/orders/:id/status", async (req, res) => {
  // TODO(task 11): body { status }. 409 unless it is NEXT[current]; update with
  //   the filter { _id, status: current }, $set the status and $push { status, at }
  //   onto timeline; 0 modified is a 409. This route publishes nothing itself.
  // TODO(task 20): on delivered, set the rider back to free: true, order: null.
  throw new Error("TODO(task 11): write POST /orders/:id/status");
});

app.get("/riders/nearest", async (req, res) => {
  // TODO(task 20): ?lat=&lng= checked with Zod; 200 { rider_id, lat, lng, distance_m }
  //   or 404 { error: "No free rider within 5 km" }.
  throw new Error("TODO(task 20): write GET /riders/nearest");
});

// The one error handler (as in RailSeat): Zod errors are 400, HttpError has
// its own status, anything else is a 500.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Invalid request",
      issues: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});
