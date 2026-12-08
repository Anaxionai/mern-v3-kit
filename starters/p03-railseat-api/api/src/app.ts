// The Express app: middleware, routers and the one error handler.
// server.ts starts it; the tests use it with supertest, without a port.

import express from "express";
import type { NextFunction, Request, Response } from "express";
import { bookingsRouter } from "./routes/bookings.ts";
import { trainsRouter } from "./routes/trains.ts";

export const app = express();

app.use(express.json());

// A quick check that the server runs. No task needs it.
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(trainsRouter); // GET /trains/search, GET /journeys/:journeyId/seats (task 10)
app.use(bookingsRouter); // POST /bookings, GET and DELETE /bookings/:pnr (task 11)

// One error handler for the whole app. Express 5 sends it every error that a
// route throws, also from an async route. Every error body is { error }.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  // TODO(task 10): answer 404 { error } for NotFound, and 400
  //   { error: "Invalid request", issues: [{ path, message }] } for a ZodError,
  //   where path is the field's name as dotted text, such as "passenger.age".
  // TODO(task 11): answer 409 { error } for SeatTaken and AlreadyCancelled.
  console.error(err);
  res.status(500).json({
    error: err instanceof Error ? err.message : "Internal server error",
  });
});
