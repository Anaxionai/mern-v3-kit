import type { DayClicks } from './api'

// Fills the gaps in a link's clicks per day (task 25), so the page draws one bar per day.
//
// Input: per_day from GET /links/:code/stats ("YYYY-MM-DD" days).
// Output: every day from the first to the last, in date order; a missing day has 0 clicks.
//   An empty list gives an empty list.
// Edge case: step through the days in UTC (Date.UTC or "T00:00:00Z"), so a time zone
//   never skips or repeats a day, also across a month end.
export function fillDays(perDay: DayClicks[]): DayClicks[] {
  throw new Error(`TODO(task 25): fill the missing days between ${perDay.length} entries`)
}
