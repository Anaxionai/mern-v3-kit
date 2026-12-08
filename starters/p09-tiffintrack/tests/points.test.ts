// Your tests for POST /riders/:id/points. Each test.todo names its task:
// change it to test(...) with a body when you reach that task.
// You will need: request from "supertest", expect and test from "vitest",
// and app from "../api/src/app.ts".

import { test } from "vitest";

test.todo("task 8: a good point gets 202 { accepted: true }");
test.todo("task 8: a latitude of 95 gets 400 { error, issues }");
test.todo(
  "task 16: a stored point is [lng, lat], and the same point posted twice is stored once",
);
