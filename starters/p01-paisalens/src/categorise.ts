// Sorting each payment into a category, with rules kept in rules.json.

import type { StatementRow } from "./load.ts";

/** Lower-case pattern to category, in file order, such as { "swiggy": "Food delivery" }. */
export type Rules = Record<string, string>;

/** Read rules.json and turn its text into a Rules object. */
export async function loadRules(path: string): Promise<Rules> {
  throw new Error("TODO(task 9): write loadRules");
}

/**
 * The category of the first pattern that the lower-cased narration includes,
 * checked in file order, or "Other" when none match.
 * TODO(task 15): take a Transaction instead of a StatementRow.
 */
export function categorise(tx: StatementRow, rules: Rules): string {
  throw new Error("TODO(task 9): write categorise");
}
