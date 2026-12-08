// Totals for the report: by month, merchant and category, money as text,
// the printed report and the bar charts.

import type { StatementRow } from "./load.ts";

/**
 * "05/01/2026" gives "2026-01": year first, so months sort in time order.
 * TODO(task 15): delete monthOf. tx.month() replaces it.
 */
export function monthOf(date: string): string {
  throw new Error("TODO(task 8): write monthOf");
}

/**
 * Month ("2026-01") to the total debitPaise of that month, built in one loop
 * with totals.get(month) ?? 0.
 * TODO(task 15): take Transaction[] and use tx.month().
 */
export function monthlyTotals(rows: StatementRow[]): Map<string, number> {
  throw new Error("TODO(task 8): write monthlyTotals");
}

/** Merchant to total debitPaise. Rows with debitPaise 0 are not spending: skip them. */
export function byMerchant(rows: StatementRow[]): Map<string, number> {
  throw new Error("TODO(task 8): write byMerchant");
}

/**
 * Whole paise as rupee text: rupees(125050) is "₹1,250.50" and rupees(5) is "₹0.05".
 * Use Math.floor, %, toLocaleString("en-IN") and padStart. Never divide into decimals.
 */
export function rupees(paise: number): string {
  throw new Error("TODO(task 8): write rupees");
}

/** Category to total debitPaise. */
export function byCategory(rows: StatementRow[]): Map<string, number> {
  throw new Error("TODO(task 9): write byCategory");
}

/**
 * The report as one string, one line at a time, joined with "\n". Three
 * sections, each with a heading and a line of dashes, and a blank line
 * between them: "Spending by month" (in month order), "Spending by category"
 * (biggest first, with a whole-number share of all money out) and
 * "Top 10 merchants". Pad the columns with padEnd and padStart.
 * TODO(task 15): take Transaction[].
 */
export function renderReport(rows: StatementRow[]): string {
  throw new Error("TODO(task 10): write renderReport");
}

/**
 * A bar of "█" blocks for `value`: the largest value gets `width` blocks.
 * Whole numbers only. When `largest` is 0, return "" (dividing by 0 gives
 * Infinity, and repeat throws a RangeError).
 */
export function bar(value: number, largest: number, width = 30): string {
  throw new Error("TODO(task 25): write bar");
}

/**
 * The title, a line of dashes, then one line per entry in the order of the
 * Map: the label, the amount with rupees, a space and the bar.
 */
export function barChart(title: string, totals: Map<string, number>): string {
  throw new Error("TODO(task 25): write barChart");
}
