// Repeats that must take effect once (task 11).

import { test } from "vitest";

test.todo("TODO(task 11): one event posted 3 times gives one payment");
test.todo(
  "TODO(task 11): the same order request twice gives one order_id, the second with Idempotent-Replayed: true",
);
test.todo("TODO(task 11): the same key with another PNR gets 409");
