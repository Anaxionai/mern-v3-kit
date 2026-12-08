// Week 22 problem session: dynamic programming in one dimension.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-22

/**
 * Return how many ways the porter can climb to the top step, as a bigint.
 *
 * He starts on the ground (step 0) and climbs one or two steps at a time.
 * He must never stand on a step listed in `broken`. The top step is
 * `steps`.
 *
 * Return 0n when the top step is broken. Return 1n when `steps` is 0.
 * Do not change `broken`.
 */
export function waysToClimb(steps: number, broken: number[]): bigint {
  throw new Error("TODO: write waysToClimb");
}

/**
 * Return the most pay the rider can earn without two neighbouring shifts.
 *
 * `shifts` holds the pay for each shift today, in order, in rupees. Two
 * shifts are neighbours when they sit next to each other in the array.
 *
 * Return 0 when `shifts` is empty. Do not change `shifts`.
 */
export function bestPay(shifts: number[]): number {
  throw new Error("TODO: write bestPay");
}
