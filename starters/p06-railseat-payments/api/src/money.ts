// Money is whole paise (integers): 123450 is Rs 1,234.50. Never a float of rupees.

/**
 * Rupee text to whole paise, built from the text, never a float times 100:
 * "1234.50" -> 123450, "0.10" -> 10, "12" -> 1200.
 * A negative amount, or more than two decimals ("12.345"): throw RangeError.
 */
export function parseRupees(text: string): number {
  throw new Error("TODO(task 8): write parseRupees");
}

/** Whole paise back to rupee text: 123450 -> "1234.50". */
export function formatPaise(paise: number): string {
  throw new Error("TODO(task 8): write formatPaise");
}

/**
 * Split a total into `parts` whole amounts that add up exactly to the total.
 * Leftover paise go to the first parts: splitPaise(10000, 3) is [3334, 3333, 3333].
 */
export function splitPaise(total: number, parts: number): number[] {
  throw new Error("TODO(task 8): write splitPaise");
}

/** Flat fares by coach class, in paise (PRODUCTS: fares are flat by class). */
export const FARES_PAISE = {
  SL: 45000,
  "3A": 120000,
  "2A": 175000,
  "1A": 295000,
  CC: 95000,
} as const;

/** The fare of a coach class from FARES_PAISE. An unknown class: throw RangeError. */
export function fareFor(travelClass: string): number {
  throw new Error("TODO(task 8): write fareFor");
}
