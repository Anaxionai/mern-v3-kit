// Sign-in, the refresh cookie and sign-out (task 8).

import { test } from "vitest";

// TODO(task 8): use createUser() from ./helpers.ts. In supertest, read the cookie
//   from res.headers["set-cookie"][0] and send back its part before the first ";"
//   with .set("Cookie", ...). For an expired token, sign one in the test with
//   .setExpirationTime(Math.floor(Date.now() / 1000) - 60).
test.todo(
  "TODO(task 8): an unknown email and a wrong password get the same 401 body",
);
test.todo(
  "TODO(task 8): the refresh cookie is HttpOnly, SameSite=Lax and Path=/auth",
);
test.todo(
  "TODO(task 8): GET /auth/me answers 401 without a token and with an expired token",
);
test.todo(
  "TODO(task 8): refresh rotates the cookie (the old one gets 401); logout revokes it",
);
