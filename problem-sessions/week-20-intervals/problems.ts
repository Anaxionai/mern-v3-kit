// Week 20 problem session: intervals that overlap.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-20

/**
 * Return true when no two delivery windows overlap.
 *
 * Each window is [start, end] in minutes after midnight. Two windows
 * overlap when one starts before the other ends. Touching windows, where
 * one ends at the minute the next starts, do not overlap.
 *
 * Return true when `windows` is empty. Do not change `windows` or the
 * pairs in it.
 */
export function canDoAll(windows: [number, number][]): boolean {
  throw new Error("TODO: write canDoAll");
}

/**
 * Return the periods when at least one seat was on hold.
 *
 * Each hold is [start, end] in minutes after midnight, in any order. Join
 * holds that overlap or touch. Return the periods as pairs, sorted by
 * start.
 *
 * Return [] when `holds` is empty. Do not change `holds` or the pairs in it.
 */
export function heldPeriods(holds: [number, number][]): [number, number][] {
  throw new Error("TODO: write heldPeriods");
}
