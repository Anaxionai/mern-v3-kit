// Week 12 problem session: recursion.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-12

/** A folder holds amounts in paise and other folders, in any mix. */
export type Folder = (number | Folder)[];

/**
 * Return every amount in `folder` as one flat array, from left to right.
 *
 * Folders sit at most 50 levels deep. Write the recursion yourself: do not
 * use `flat(Infinity)`.
 *
 * Return a new array. Do not change `folder` or any folder inside it.
 */
export function flatten(folder: Folder): number[] {
  throw new Error("TODO: write flatten");
}

/**
 * Return every choice of vouchers whose values add up to exactly `bill`.
 *
 * Use each voucher at most once, and keep each choice in the order of
 * `vouchers`. Two vouchers with the same value are different vouchers.
 * The choices can come in any order.
 *
 * Return [] when no choice adds up to `bill`, and for an empty array.
 * Do not change `vouchers`.
 */
export function voucherChoices(vouchers: number[], bill: number): number[][] {
  throw new Error("TODO: write voucherChoices");
}
