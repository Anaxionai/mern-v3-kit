// Sign in with Google (task 15): the parts a test can check without Google.

import { test } from "vitest";

// TODO(task 15): call GET /auth/google/callback?code=x&state=wrong with an
//   oidc_state cookie that differs. Spy on fetch (vi.spyOn(globalThis, "fetch"))
//   to show nothing was sent to Google.
test.todo("TODO(task 15): a wrong state gets 400 before any call to Google");
