// Week 11 problem session: binary search.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-11

/**
 * Return the position of the first train that leaves at or after `arrival`.
 *
 * `departures` holds minutes after midnight, sorted from earliest to
 * latest. Two or more trains can leave at the same minute.
 *
 * Return -1 when every train leaves before `arrival`, and for an empty
 * array. Write the halving yourself: do not use `findIndex` or `indexOf`.
 * Do not change `departures`.
 */
export function firstTrainAtOrAfter(departures: number[], arrival: number): number {
  throw new Error("TODO: write firstTrainAtOrAfter");
}

/**
 * Return the smallest possible number of passengers for the busiest TTE.
 *
 * `passengers` holds the passengers in each coach, in the train's order.
 * Each of the `checkers` TTEs checks one run of neighbouring coaches. No
 * coach is split, and a TTE may check no coaches.
 *
 * Return 0 for an empty array. Do not change `passengers`.
 */
export function smallestBusiestLoad(passengers: number[], checkers: number): number {
  throw new Error("TODO: write smallestBusiestLoad");
}
