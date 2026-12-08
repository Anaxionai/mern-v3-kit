// Week 21 problem session: greedy choices, and why they are safe.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-21

/**
 * Return the largest number of uploads that fit in `freeMinutes`.
 *
 * `lengths` holds the length of each upload in the ReelPipe queue, in
 * minutes. You may pick any uploads, in any order. Their total length must
 * be equal to or less than `freeMinutes`.
 *
 * Return 0 when `lengths` is empty. Do not change `lengths`.
 */
export function mostVideos(lengths: number[], freeMinutes: number): number {
  throw new Error("TODO: write mostVideos");
}

/**
 * Return the largest number of requests the retiring room can accept.
 *
 * Each request is [start, end] in hours after Monday 00:00. The room takes
 * one guest at a time. Two requests overlap when one starts before the
 * other ends. Touching requests do not overlap.
 *
 * Return 0 when `requests` is empty. Do not change `requests` or the pairs
 * in it.
 */
export function mostBookings(requests: [number, number][]): number {
  throw new Error("TODO: write mostBookings");
}
