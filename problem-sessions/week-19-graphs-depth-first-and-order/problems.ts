// Week 19 problem session: depth-first search on graphs, groups and run order.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-19

/**
 * Return how many groups of friends the shared bills make.
 *
 * Each pair in `shared` joins two friends, whichever name comes first. Two
 * friends are in the same group when a chain of shared bills joins them. A
 * friend who shared no bill is a group of one.
 *
 * Return 0 when `friends` is empty. Do not change the arrays.
 */
export function countGroups(friends: string[], shared: [string, string][]): number {
  throw new Error("TODO: write countGroups");
}

/**
 * Return an order that runs every job once, after all the jobs it needs.
 *
 * `needs` maps each pipeline job to the jobs that must finish before it
 * starts. Any order that keeps every rule is correct.
 *
 * Throw an Error whose message starts with "cycle" when the jobs contain a
 * cycle. A job that needs itself is a cycle too. Return [] when `needs` is
 * empty. Do not change `needs`.
 */
export function runOrder(needs: Record<string, string[]>): string[] {
  throw new Error("TODO: write runOrder");
}
