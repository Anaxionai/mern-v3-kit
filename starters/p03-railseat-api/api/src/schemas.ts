// Zod schemas for what comes in, and the shapes of what goes out.
// The field names follow the RailSeat API contract that the P4 web app uses:
// JSON is snake_case (journey_id), Mongoose fields are camelCase (trainNumber).

import { z } from "zod";
import type { Booking } from "./models/booking.ts";

/**
 * GET /trains/search?from=NDLS&to=BCT&date=2026-12-01
 * TODO(task 13): a station-code pattern on from and to (/^[A-Z]{1,4}$/; Raipur is R), a refine
 *   so that from and to differ (its message on "to"), limit 1 to 50 (default 20)
 *   and offset 0 or more (default 0), with z.coerce.number(), because query
 *   values arrive as text.
 */
export const searchQuery = z.object({
  // TODO(task 10): from, to and date (z.iso.date()).
});

/** One search result: one journey of a train that stops at `from` before `to`. */
export type TrainResult = {
  journey_id: string; // the journey's ObjectId as text
  train_number: string;
  train_name: string;
  departs: string; // "HH:MM" at the `from` station
  arrives: string; // "HH:MM" at the `to` station
  free_seats: number;
};

/** One seat of a journey: seat_id is the seat's ObjectId as text. */
export type SeatOut = {
  seat_id: string;
  coach: string; // such as "B1"
  travel_class: string; // such as "3A"
  number: number;
  booked: boolean;
};

/**
 * POST /bookings: journey_id and seat_id (each an ObjectId as text, 24 hex
 * characters) and passenger { name, age }.
 * TODO(task 13): name 2 to 60 characters, age a whole number from 1 to 120,
 *   each with a clear message.
 */
export const bookingIn = z.object({
  // TODO(task 11): journey_id, seat_id and passenger.
});

/** The parsed body of POST /bookings, as bookSeat receives it. */
export type BookingInput = z.infer<typeof bookingIn>;

/** What every booking route answers. */
export type BookingOut = {
  pnr: string; // 10 characters, A to Z and 0 to 9
  status: "confirmed" | "cancelled";
  journey_id: string;
  travel_date: string; // "YYYY-MM-DD"
  train_number: string;
  train_name: string;
  coach: string;
  seat_number: number;
  passenger_name: string;
};

/**
 * Turn a Booking document into a BookingOut (ids as text, snake_case names).
 * InstanceType<typeof Booking> is a Booking document: its fields are typed as soon
 * as you write the Booking schema (task 9).
 */
export function toBookingOut(
  booking: InstanceType<typeof Booking>,
): BookingOut {
  throw new Error("TODO(task 11): write toBookingOut");
}
