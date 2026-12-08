// GET /riders/nearest and the rider claim in POST /orders.
// Riders north of the restaurant: free at 300 m, busy at 100 m, free at 2 km, free at 8 km.

import { test } from "vitest";

test.todo("task 20: the nearest free rider is the 300 m one, about 300 m away");
test.todo("task 20: with the 300 m rider busy, the 2 km one");
test.todo("task 20: with only the 8 km rider free, a 404");
test.todo(
  "task 20: two orders at once with one free rider give one 201 and one 409",
);
