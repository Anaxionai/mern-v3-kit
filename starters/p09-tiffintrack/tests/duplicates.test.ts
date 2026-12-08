// The race test: one point posted 20 times at once (Promise.all + supertest)
// must be accepted exactly once. It fails with the simple isNewPoint and
// passes with the atomic one.

import { test } from "vitest";

test.todo("task 10: one point sent 20 times at once is accepted once");
