// Deny by default (task 11): every route outside PUBLIC_ROUTES answers 401 without a token.

import { test } from "vitest";

/** Every "METHOD /path" that anyone may call without a token. */
const PUBLIC_ROUTES = new Set<string>([
  // TODO(task 11): your public routes, such as "GET /trains/search".
]);

// TODO(task 11): walk app.router.stack (import { app } from "../src/app.ts"). A layer
//   with `route` is a route: its methods are Object.keys(layer.route.methods), in
//   lower case. A layer with `handle.stack` is a router: walk its stack too.
//   Then call every route not in PUBLIC_ROUTES with no token, with "x" for each
//   :param, and expect 401. test.each(routes)(...) gives one test per route.
test.todo(
  `TODO(task 11): every route outside the ${PUBLIC_ROUTES.size} public ones answers 401 without a token`,
);
test.todo(
  "TODO(task 11): GET /admin/users is 403 for a passenger and an agent, 200 for an admin",
);
