// Week 18 problem session: graphs and the fewest steps.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-18

/**
 * Return the fewest hops a rider needs from `start` to `end`.
 *
 * `neighbours` maps each Pune delivery area to the areas that share a
 * border with it. A hop is one move to a neighbouring area. An area that is
 * not a key in `neighbours` has no neighbours.
 *
 * Return 0 when `start` equals `end`. Return -1 when no route exists.
 * Do not change `neighbours`.
 */
export function fewestHops(neighbours: Record<string, string[]>, start: string, end: string): number {
  throw new Error("TODO: write fewestHops");
}

/**
 * Return the fewest trains you must take from `start` to `end`.
 *
 * `trains` maps each train number to the station codes where it stops.
 * You can board or leave a train at any of its stops, in either direction.
 * Count trains, not stops.
 *
 * Return 0 when `start` equals `end`. Return -1 when no journey exists.
 * Do not change `trains`.
 */
export function fewestTrains(trains: Record<string, string[]>, start: string, end: string): number {
  throw new Error("TODO: write fewestTrains");
}
