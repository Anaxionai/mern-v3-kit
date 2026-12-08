// In its own file, so a test can import it without starting the worker's loop.

/**
 * Seconds before a failed job comes back: 10 for attempt 1, 20 for 2, 40 for 3,
 * doubling, and never more than 300.
 * TODO(task 14): write it.
 */
export function backoffSeconds(attempt: number): number {
  throw new Error("TODO(task 14): write backoffSeconds");
}
