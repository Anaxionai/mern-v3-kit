// Sign-up and email verification (task 7). Write each test.todo as a real test.

import { test } from "vitest";

// TODO(task 7): vi.mock("../src/email.ts") at the top, so no email is sent. Read the
//   token from vi.mocked(sendEmail).mock.calls: the text is the third argument of
//   the last call.
test.todo(
  "TODO(task 7): sign-up stores an argon2id hash ($argon2id$...) and the role passenger",
);
test.todo("TODO(task 7): a taken email gets 409");
test.todo(
  "TODO(task 7): the emailed token verifies once; a reused token gets 400",
);
