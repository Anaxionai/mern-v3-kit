// Week 23 problem session: dynamic programming with two-dimensional tables.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-23

/**
 * Return how many routes go from the top-left to the bottom-right junction.
 *
 * Each string in `grid` is one row: "." is an open junction and "#" is a
 * closed one. The rider moves only right or down and never enters a
 * closed junction. The count can be very large, so return a bigint.
 *
 * Return 0n when `grid` is empty, or when the first or the last junction is
 * closed.
 */
export function countRoutes(grid: string[]): bigint {
  throw new Error("TODO: write countRoutes");
}

/**
 * Return the fewest edits that turn `typed` into `name`.
 *
 * One edit adds a letter, removes a letter or changes one letter into
 * another. A space counts as a letter.
 *
 * Return name.length when `typed` is empty, and typed.length when `name`
 * is empty.
 */
export function editDistance(typed: string, name: string): number {
  throw new Error("TODO: write editDistance");
}
