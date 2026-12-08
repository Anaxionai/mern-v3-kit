// Week 6 problem session: counting and fast lookup with a Map or a Set.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-06

/**
 * Return the PNR of the earliest request that repeats an earlier request.
 *
 * `pnrs` holds the PNR of each booking request, in the order they arrive.
 * Return "" when no PNR repeats. An empty array returns "".
 * Do not change `pnrs`.
 */
export function firstRepeat(pnrs: string[]): string {
  throw new Error("TODO: write firstRepeat");
}

/**
 * Return the positions of the two spends that add up to `payment`.
 *
 * `spends` holds amounts in paise. Return the positions as [first, second],
 * smaller position first. The two spends must be at different positions.
 * At most one pair adds up to `payment`.
 *
 * Return [-1, -1] when no pair adds up to `payment`, or when the array has
 * fewer than two items. Do not change `spends`.
 */
export function matchingPair(spends: number[], payment: number): [number, number] {
  throw new Error("TODO: write matchingPair");
}
