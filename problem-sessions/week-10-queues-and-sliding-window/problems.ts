// Week 10 problem session: queues and a window that slides.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-10

/**
 * For each click, return how many clicks fall in the 60 seconds ending at it.
 *
 * `times` holds the second of each click and never goes down. For a click
 * at second t, count that click and the earlier clicks in the array with a
 * time from t - 59 to t.
 *
 * Return an array of the same length as `times`. Return [] for an empty
 * array. Do not change `times`.
 */
export function clicksInLastMinute(times: number[]): number[] {
  throw new Error("TODO: write clicksInLastMinute");
}

/**
 * Return the number of days in the longest run that stays within `limit`.
 *
 * `spends` holds the spending on each day, in paise. A run is one or more
 * days next to each other, and its total must be less than or equal to
 * `limit`.
 *
 * Return 0 when no single day fits, and for an empty array.
 * Do not change `spends`.
 */
export function longestWithinLimit(spends: number[], limit: number): number {
  throw new Error("TODO: write longestWithinLimit");
}
