// The change stream: start watchOrders with a fake publish that records its
// calls, wait for the stream's "ready" event (once(stream, "ready") from
// node:events), change a status with Order.updateOne, then
// await vi.waitFor(...) until publish was called once. Close the stream at the end.

import { test } from "vitest";

test.todo("task 11: a status change reaches publish");
