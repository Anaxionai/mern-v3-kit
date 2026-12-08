// Lockout and security events (task 14).

import { test } from "vitest";

// TODO(task 14): never wait 15 minutes: move lockedUntil into the past with User.updateOne.
test.todo("TODO(task 14): five wrong passwords, then the right one gets 429");
test.todo(
  "TODO(task 14): after lockedUntil has passed, the right password gets 200",
);
test.todo(
  "TODO(task 14): an account_locked event exists and no event holds the password sent",
);
