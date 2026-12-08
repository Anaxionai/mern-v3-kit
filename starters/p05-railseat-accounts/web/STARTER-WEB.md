# RailSeat accounts, the web part (P5, React)

New files for your own `railseat/web/`: the session context, the role guard, six pages (forms ready, API calls TODO; `Forbidden` ready) and the outline of `roles.spec.ts`. Read `../STARTER.md` first: it adds the API part.

## Copy it in (task 7)

In task 7's folder, after the API part:

```bash
cp -rn ~/mern-v3-kit/starters/p05-railseat-accounts/web/{src,tests} railseat/web/
```

Then paste this block at the end of your own `src/api/client.ts`. The new pages import its names. It needs your P4 `ApiError`.

```ts
// ---- P5 accounts (from the p05 add-on's STARTER-WEB.md) ----
export type Role = 'passenger' | 'agent' | 'admin'
export type AuthUser = { id: string; email: string; role: Role }
export type LoginBody = { access_token: string; token_type: 'bearer'; user: AuthUser }

/** The refresh failed: the user must sign in again. */
export class SessionExpiredError extends ApiError {
  constructor() {
    super(401, 'Please sign in again.')
  }
}

/** A 403: the user is known but not allowed. Never refresh or sign out on it. */
export class ForbiddenError extends ApiError {
  constructor(message: string) {
    super(403, message)
  }
}

let accessToken: string | null = null // memory only, never localStorage
export function setToken(token: string | null): void {
  accessToken = token
}
export function getToken(): string | null {
  return accessToken
}

/** POST /auth/refresh once for every caller at the same moment; setToken(); return the body. */
export function refreshSession(): Promise<LoginBody> {
  throw new Error('TODO(task 9): write refreshSession')
}
// TODO(task 9): in api(), send `Authorization: Bearer <token>` when there is one, and
//   credentials: 'include' on every request. On a 401 from any path except
//   /auth/login and /auth/refresh, await refreshSession() and retry once; if that
//   fails, setToken(null) and throw SessionExpiredError.
// TODO(task 13): in api(), throw ForbiddenError on a 403.
```

Check with `npm run build` and `npm test` in `railseat/web/`: both pass.

## Lines to add to your own files

- **Task 7.** `src/App.tsx`: a `<Route>` for `/signup` and `/verify`. Pages are default exports. `src/api/client.ts`: `POST /auth/verify` answers **204 with no body**, so in `api()` return before `res.json()` when `res.status === 204` (logout and reset answer 204 too).
- **Task 9.** `src/main.tsx`: wrap `<App />` in `<AuthProvider>` (a named export of `src/auth/AuthContext.tsx`), inside `<BrowserRouter>`. `src/App.tsx`: the `/login` route, and in the header the email and a `Sign out` button, or a `Sign in` link. Your `QueryClient` defaults: never retry a query that failed with 401 or 403. On `SessionExpiredError` (a `QueryCache` and `MutationCache` `onError` in `main.tsx` is one way), clear the user and open `/login`, which says `Please sign in again.` `src/routes/MyBookings.tsx`: `Signed in as <email>` from a query on `GET /auth/me`; until task 11 it is the only request that needs a token, so it is the one the expiry test sees fail with 401.
- **Task 10.** `src/App.tsx`: the `/reset` route.
- **Task 13.**
  - `src/App.tsx`: wrap the seat map and My bookings in `<RequireAuth roles={[...all three]}>`, add `/admin` for `admin` only, and an `Admin` link that only admins see.
  - `src/api/queries.ts`: `useMyBookings()` (key `['bookings', 'mine']`, `GET /bookings`) and `useAdminUsers()`. `useCancelBooking()` and `useBookSeat()` also invalidate `['bookings', 'mine']` on success, so My bookings shows the change without a reload.
  - `src/routes/MyBookings.tsx`: one card per booking from `useMyBookings()`; keep P4's cards and `Cancel`. Delete `src/pnrs.ts` and the `savePnr` call in `SeatMap.tsx`.
  - `tests/e2e/booking.spec.ts`: sign in as Asha first with the labels `Email` and `Password` and the button `Sign in`, then open the search form with `page.getByRole('link', { name: 'Search', exact: true })` (sign-in lands on My bookings). My bookings now lists every booking Asha ever made, so read the new PNR from the `PNR` output and work inside `page.getByRole('listitem').filter({ hasText: pnr })`. The lost-race test's own `POST /bookings` now needs a token: `POST /auth/login` as `ravi@example.com` with `process.env.SEED_PASSWORD` first, then send `Authorization: Bearer <access_token>`.
- **Task 15.** `src/routes/Login.tsx`: the `Sign in with Google` link (see its TODO).

## Run it

```bash
npm run dev     # http://localhost:5173, with the API on 3000
npm run build
npm test
SEED_PASSWORD='<your seed password>' npx playwright test   # from task 13, API and seed users ready
```

## Your TODOs (web)

| Task | Files | What you write |
|---|---|---|
| 7 | `routes/Signup.tsx`, `routes/Verify.tsx` | both API calls |
| 9 | `src/api/client.ts` (the block), `auth/AuthContext.tsx`, `routes/Login.tsx` | `refreshSession()`, the bearer header and the one retry; restore on start, `login`, `logout`; the submit |
| 10 | `routes/ResetPassword.tsx`, `routes/Login.tsx` | the two-state switch and both calls; the `Forgot password?` link |
| 13 | `auth/RequireAuth.tsx`, `routes/Admin.tsx`, `src/api/client.ts`, `tests/e2e/roles.spec.ts` | the guard; the user list; `ForbiddenError` on 403; the test |
| 15 | `routes/Login.tsx` | the `Sign in with Google` link |

Style the pages as you like; keep the labels, button names and texts of the UI contract.
