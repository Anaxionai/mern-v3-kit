// What the worker does with one click (task 22). It lives in its own file, so the
// tests can call it without a worker.

import type { ClickData } from "./queue.ts";

/**
 * Counts one click:
 * - task 22: Link.updateOne({ code }, { $inc: { clicks: 1 } });
 * - task 25: also HINCRBY clicks:<code> <day> 1 and ZINCRBY top:links 1 <code> (redis
 *   from cache.ts), where day is the India date of data.ts:
 *   new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(data.ts)).
 *   20:00 UTC on 25 November is 26 November in India.
 */
export async function countClick(data: ClickData): Promise<void> {
  throw new Error(`TODO(task 22): count a click for ${data.code}`);
}
