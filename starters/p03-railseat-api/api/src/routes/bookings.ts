// Booking routes (task 11). Each one calls a function in services/booking.ts.

import { Router } from "express";

export const bookingsRouter = Router();

/** POST /bookings: parse the body with bookingIn, call bookSeat, answer 201. */
bookingsRouter.post("/bookings", async (req, res) => {
  throw new Error("TODO(task 11): write POST /bookings");
});

/** GET /bookings/:pnr: 200 with the booking, or 404. */
bookingsRouter.get("/bookings/:pnr", async (req, res) => {
  throw new Error("TODO(task 11): write GET /bookings/:pnr");
});

/** DELETE /bookings/:pnr: 200 with the cancelled booking, 404, or 409 if cancelled already. */
bookingsRouter.delete("/bookings/:pnr", async (req, res) => {
  throw new Error("TODO(task 11): write DELETE /bookings/:pnr");
});
