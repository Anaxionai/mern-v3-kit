// Orders during a release (task 23): node scripts/orderLoop.ts --seconds 120
// Every 200 ms: place an order at http://localhost:8080, then move it to picked_up, nearby and
// delivered (which frees its rider). Count every answer by status code and by X-App-Version.

import { parseArgs } from "node:util";

const BASE = "http://localhost:8080";

const { values } = parseArgs({
  options: { seconds: { type: "string", default: "120" } },
});
const until = Date.now() + Number(values.seconds) * 1000;

/** Answers by status code ("201", "200", "409", or "fetch error"), and by app version. */
const byStatus = new Map<string, number>();
const byVersion = new Map<string, number>();
const counts = { failed: 0 };

/**
 * One order from placed to delivered. Use your P9 order body, with the restaurant near the
 * simulated riders. For every answer, count res.status and res.headers.get("x-app-version")
 * (or "none"); a 5xx status or a fetch error adds 1 to counts.failed.
 * TODO(task 23): write it.
 */
export async function oneOrder(): Promise<void> {
  throw new Error("TODO(task 23): write oneOrder");
}

// TODO(task 23): until `until`, start oneOrder() every 200 ms without waiting for the last
//   one (setInterval), wait for every order to finish, then print the summary below.
console.log(
  `TODO(task 23): place orders at ${BASE} until ${new Date(until).toISOString()}`,
);
console.log("by status:", Object.fromEntries(byStatus));
console.log("by version:", Object.fromEntries(byVersion));
console.log(`failed: ${counts.failed}`);
