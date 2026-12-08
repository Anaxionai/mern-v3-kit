// Searching trains and listing a journey's seats (task 10).

import { Router } from "express";

export const trainsRouter = Router();

/**
 * GET /trains/search?from=NDLS&to=BCT&date=2026-12-01
 * Parse req.query with searchQuery, then run your search pipeline from
 * queries/search.mongodb.js with Train.aggregate, using only the parsed values.
 * 200 with TrainResult[] (an empty list when no train runs).
 */
trainsRouter.get("/trains/search", async (req, res) => {
  // TODO(task 13): $sort by departs and train_number, then $skip the parsed
  //   offset and $limit the parsed limit. Sort first, or pages repeat trains.
  throw new Error("TODO(task 10): write GET /trains/search");
});

/**
 * GET /journeys/:journeyId/seats: every seat of the journey's train as a SeatOut,
 * booked when its _id is in bookedSeats. 404 for an unknown or malformed id
 * (test it with /^[0-9a-f]{24}$/ first, or Mongoose throws a CastError).
 */
trainsRouter.get("/journeys/:journeyId/seats", async (req, res) => {
  throw new Error("TODO(task 10): write GET /journeys/:journeyId/seats");
});
