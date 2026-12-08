// Forgotten passwords (task 10).

import { test } from "vitest";

// TODO(task 10): mock sendEmail as in signup.test.ts. To test expiry, move the
//   token's expiresAt into the past with AuthToken.updateOne(...).
test.todo(
  "TODO(task 10): a known and an unknown email get the same status and body",
);
test.todo(
  "TODO(task 10): a reset token works once, and the old password then fails",
);
test.todo("TODO(task 10): an expired reset token gets 400");
