// The order state machine through the API.
// From task 20 every new order needs a free rider nearby: call addRider
// from ./fixtures.ts first.

import { test } from "vitest";

test.todo("task 11: an order moves placed, picked_up, nearby, delivered");
test.todo("task 11: placed to delivered is a 409");
test.todo("task 11: two picked_up at once give one 200 and one 409");
test.todo("task 11: an unknown or malformed id is a 404");
