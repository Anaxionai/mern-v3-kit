# RailSeat accounts: the Guided add-on for P5 (module 7, week 10)

An add-on: new files for **your own** `railseat/` folder, the one you copy forward from P4, with the same paths. It never replaces a file you have. You get the auth and admin routers, the security helpers, the three models, the seed script, one test file per task and two document outlines. Every piece of logic is `TODO(task NN)`, where NN is the task number in module 7. The web part: see `web/STARTER-WEB.md`.

## What is included

| Path in `railseat/` | What it is |
|---|---|
| `api/src/models/user.ts`, `authToken.ts`, `securityEvent.ts` | The three models, with empty schemas: the fields are TODOs |
| `api/src/security.ts` | `hashPassword`, `verifyPassword`, `hashToken`, `makeToken`, `signAccess`, `currentUser`, `requireRole`, `DUMMY_HASH`, `logEvent`: signatures and TODOs |
| `api/src/email.ts` | `sendEmail(to, subject, text)`: TODO |
| `api/src/routes/auth.ts` | `authRouter` with every `/auth` route, `startSession`, `googleConfig`: TODOs |
| `api/src/routes/admin.ts` | `adminRouter`: the guard and both routes are TODOs |
| `api/seed/makeUsers.ts` | The four seed users and the `SEED_PASSWORD` check; saving them is a TODO |
| `api/tests/helpers.ts` | `createUser()` and `tokenFor()`: TODOs |
| `api/tests/*.test.ts` | `signup`, `login`, `reset`, `permissions`, `ownership`, `lockout`, `google`: each a `test.todo` plan |
| `docs/permissions.md`, `docs/owasp-checklist.md` | Outlines for tasks 11 and 16 |

## Copy it in (task 7)

Run `git -C ~/mern-v3-kit pull`. Then, in Git Bash, in task 7's folder, after you copied `railseat/` from P4:

```bash
cp -rn ~/mern-v3-kit/starters/p05-railseat-accounts/{api,docs} railseat/
```

`-n` never overwrites a file you have. The add-on imports no new package, so `npm test` passes as soon as it is in: the new tests are `todo`.

## Lines to add to your own files

Do each when its task comes. All of them are in `railseat/api/`.

- **Task 7.** `src/errors.ts`: `InvalidToken` (400) and `EmailTaken` (409), as your P3 classes. `src/schemas.ts`: `credentialsIn` and a `{ token }` body. `src/app.ts`: `import { authRouter } from "./routes/auth.ts"`, `app.use(authRouter)` after your trains router, and both errors in the error handler. `.env.example`: `SMTP_HOST`, `SMTP_PORT`, `WEB_URL`.
- **Task 7, `tests/setup.ts`.** In `beforeAll`, `await User.init()` and `await AuthToken.init()`, so the unique indexes exist before a test. If your `beforeEach` empties models one by one (not every collection), also empty `User` and `AuthToken` (and `SecurityEvent` from task 14). Give `MongoMemoryReplSet.create` a longer start time, because from now on many test files each start a MongoDB:
  ```ts
  replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: "wiredTiger" },
    instanceOpts: [{ launchTimeout: 60_000 }],
  });
  ```
- **Task 8.** `src/errors.ts`: `Unauthorised` (401), `Forbidden` (403), both in the error handler. `src/app.ts`: `app.use(cookieParser())` and `credentials: true` in your `cors(...)` options. `vitest.config.ts`: inside `test`, `env: { JWT_SECRET: "<a made-up test value>" }` and `testTimeout: 30_000` (argon2 is slow on purpose). `.env.example`: `JWT_SECRET`, `ACCESS_TOKEN_MINUTES`, `REFRESH_TOKEN_DAYS`, `COOKIE_SECURE`.
- **Task 10.** `src/schemas.ts`: an `{ email }` body and a `{ token, password }` body (10 or more characters).
- **Task 11.** `src/app.ts`: the order the brief gives (public routers, then `app.use(currentUser)`, then the bookings and admin routers). `package.json`: `npm pkg set scripts.seed:users="node --env-file-if-exists=.env seed/makeUsers.ts"`. `.env.example`: `SEED_PASSWORD`. Your P3 tests now get 401: give each request `.set("Authorization", ...)` with a token from `tokenFor()`. If your app has `GET /health` (the P3 starter's), add it to `PUBLIC_ROUTES`.
- **Task 12.** `src/models/booking.ts`: `user` (an ObjectId with `ref: "User"`). `src/services/booking.ts`: `bookSeat(data, user)`, `import type { UserDoc } from "../models/user.ts"`, and this function, which you write:
  ```ts
  /** The booking with this PNR, or NotFound. A passenger who does not own it gets the
   *  same NotFound; agents and admins pass. The only place that loads a booking by PNR. */
  export async function getBookingFor(user: UserDoc, pnr: string) {
    throw new Error("TODO(task 12): write getBookingFor");
  }
  ```
- **Task 14.** `src/errors.ts`: `TooManyAttempts` (429), in the error handler.
- **Task 15.** `.env.example`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`.

The briefs install the packages when a task needs them: `argon2` and `nodemailer` (task 7), `jose` and `cookie-parser` (task 8), `openid-client` (task 15).

## Run it

In `railseat/api/`, with the lab's `mongo` profile up (MongoDB and Mailpit):

```bash
npm run dev          # RailSeat API on http://localhost:3000
npm test             # the new tests show as todo until you write them
npm run typecheck    # prints nothing after the command line
npm run seed:users   # from task 11
```

Every new route answers 500 with its TODO message until you write it.

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 7 | `models/user.ts`, `models/authToken.ts`, `security.ts`, `email.ts`, `routes/auth.ts`, `tests/signup.test.ts` | the fields; `hashPassword`, `verifyPassword`, `hashToken`, `makeToken`; `sendEmail`; sign-up and verify; 3 tests |
| 8 | `security.ts`, `routes/auth.ts`, `tests/helpers.ts`, `tests/login.test.ts` | `signAccess`, `currentUser`; `startSession`, login, refresh, logout, `/auth/me`; `createUser`; 4 tests |
| 9 | the web part | see `web/STARTER-WEB.md` |
| 10 | `routes/auth.ts`, `tests/reset.test.ts` | forgot and reset; 3 tests |
| 11 | `security.ts`, `routes/admin.ts`, `seed/makeUsers.ts`, `tests/helpers.ts`, `tests/permissions.test.ts`, `docs/permissions.md` | `requireRole`; the guard and both admin routes; saving the users; `tokenFor`; `PUBLIC_ROUTES`, the route walk, 2 tests; the matrix |
| 12 | your `services/booking.ts` (block above), `tests/ownership.test.ts` | `getBookingFor`, `GET /bookings`; 3 tests |
| 13 | the web part | see `web/STARTER-WEB.md` |
| 14 | `models/user.ts`, `models/securityEvent.ts`, `security.ts`, `routes/auth.ts`, `routes/admin.ts`, `tests/lockout.test.ts` | the lock fields; the event model; `DUMMY_HASH`, `logEvent`; the lockout; `role_changed`; 3 tests |
| 15 | `models/user.ts`, `routes/auth.ts`, `tests/google.test.ts` | `googleSub`; `googleConfig`, both Google routes; 1 test |
| 16 | `docs/owasp-checklist.md` | all ten rows, and your two fixes in your own files |

Task 17, the wrap-up, has no TODO: you write `railseat/README.md` and `EXPLAIN.md`. Tasks 1 to 6 are learn cards and the concept check.

Search for `TODO(task` in VS Code (Ctrl+Shift+F) to see what is left. When a `test.todo` becomes a real test, write it with `test(...)`.

## What you still write yourself

Every TODO above, the schema and error lines in your own files, `GET /bookings` with the owner set in `POST /bookings` (task 12), and your `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`.

From task 8 on, copy your own `railseat/` forward with `tar`, as in P1, never this add-on again:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```
