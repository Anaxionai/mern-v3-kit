// Week 9 problem session: stacks.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-09

/**
 * Return true when every bracket in `rule` is matched correctly.
 *
 * The brackets are (), [] and {}. Ignore every other character. Every
 * opening bracket needs a closing bracket of the same kind, later in the
 * text. A pair that opens inside another pair must also close inside it.
 *
 * Return true when the rule has no brackets, including "".
 */
export function bracketsMatch(rule: string): boolean {
  throw new Error("TODO: write bracketsMatch");
}

/**
 * For each over, return how many overs later a bigger over comes.
 *
 * `runs` holds the runs scored in each over, in order. A bigger over has
 * more runs, not the same number. Use 0 for an over that no later over
 * beats.
 *
 * Return an array of the same length as `runs`. Return [] for an empty
 * array. Do not change `runs`.
 */
export function oversUntilBigger(runs: number[]): number[] {
  throw new Error("TODO: write oversUntilBigger");
}
