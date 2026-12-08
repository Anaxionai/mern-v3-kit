// Week 8 problem session: sort with a comparator, then two pointers.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-08

/** One train: its 5-digit number, its departure time ("06:20") and its fare in paise. */
export type Train = { number: string; departs: string; fare: number };

/**
 * Return the train numbers in order of departure time, earliest first.
 *
 * When two trains leave at the same time, put the lower fare first. When the
 * time and the fare are the same, keep the order of `trains`.
 *
 * Return [] for an empty array. Do not change `trains`.
 */
export function departureOrder(trains: Train[]): string[] {
  throw new Error("TODO: write departureOrder");
}

/**
 * Return the largest total of two different gifts that fits the budget.
 *
 * `prices` holds gift prices in paise. The total must be less than or
 * equal to `budget`. Two gifts can have the same price.
 *
 * Return -1 when every pair costs more than `budget`, or when the array has
 * fewer than two items. Do not change `prices`.
 */
export function bestPairTotal(prices: number[], budget: number): number {
  throw new Error("TODO: write bestPairTotal");
}
