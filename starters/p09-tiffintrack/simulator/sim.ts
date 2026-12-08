// The rider simulator: npm run sim -- --riders 50 --seconds 60
// Each rider moves around Pune and posts numbered GPS points to the API.

import { parseArgs } from "node:util";

const API_URL = process.env.API_URL ?? "http://localhost:3000";
/** Pune centre (Shivajinagar). */
export const CENTRE = { lat: 18.5204, lng: 73.8567 };

const { values } = parseArgs({
  options: {
    riders: { type: "string", default: "50" },
    seconds: { type: "string", default: "60" },
    block: { type: "boolean", default: false }, // task 8, step 12
    flaky: { type: "boolean", default: false }, // task 10, step 1
  },
});

/** Count every post here: the summary line prints them. */
const counts = { sent: 0, errors: 0 };

/**
 * One rider, until the time `until` (milliseconds, like Date.now()).
 * TODO(task 8): start near CENTRE (plus a random -0.045 to 0.045 on each number),
 *   then each tick move 0.00015 degrees towards a random target (a new one when
 *   closer than 0.00045), post { seq, lat, lng, ts } to API_URL/riders/<id>/points
 *   with fetch, count counts.sent and counts.errors, and wait 2 s with setTimeout from
 *   node:timers/promises. seq starts at Math.floor(Date.now() / 1000) and grows by 1.
 *   --block waits with a busy while loop instead.
 * TODO(task 10): --flaky: a 1 in 20 chance per tick to go offline for 5 to 15 s;
 *   keep the points, send them oldest first when back, then resend the last 3.
 */
export async function ride(riderId: number, until: number): Promise<void> {
  throw new Error("TODO(task 8): write ride");
}

const riders = Number(values.riders);
const seconds = Number(values.seconds);

// TODO(task 8): run every rider at once (Promise.all of ride(1..riders, until)),
//   then print one line: riders=<n> seconds=<n> sent=<n> errors=<n>.
console.log(
  `TODO(task 8): run ${riders} riders for ${seconds} s against ${API_URL}`,
);
console.log(
  `riders=${riders} seconds=${seconds} sent=${counts.sent} errors=${counts.errors}`,
);
