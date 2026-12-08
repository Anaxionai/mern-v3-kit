# RailSeat payments: the Guided add-on for P6 (module 8, week 11)

An add-on: new files for **your own** `railseat/` folder, the one you copy forward from P5, with the same paths. It never replaces a file you have. You get the money helpers, the state machines, five models, the MockPay client, the payment, idempotency and ledger services, the payment routes, a fake MockPay for tests, one test file per test the briefs name, and the outline of `docs/payments.md`. Every piece of logic is `TODO(task NN)`, where NN is the task number in module 8. The kit's `mockpay/README.md` is the reference for MockPay. P6 has no web part.

## What is included

| Path in `railseat/` | What it is |
|---|---|
| `api/src/money.ts` | `parseRupees`, `formatPaise`, `splitPaise`, `fareFor`: TODOs. `FARES_PAISE` ready |
| `api/src/services/orderStates.ts` | the status types ready; `ORDER_MOVES`, `PAYMENT_MOVES` (empty) and `move()`: TODOs |
| `api/src/models/order.ts`, `payment.ts`, `webhookEvent.ts`, `idempotencyKey.ts`, `ledgerEntry.ts` | empty schemas: the fields and indexes are TODOs |
| `api/src/services/mockpay.ts` | the `MockPay` interface and MockPay's types ready; `httpMockPay`, `getMockPay`, `setMockPay`, `sign`, `isValidSignature`: TODOs |
| `api/src/services/payments.ts` | `startCheckout`, `handleEvent`, `importSettlement`, `refundBooking`: TODOs |
| `api/src/services/idempotency.ts`, `ledger.ts` | `requestHash`, `claimKey`, `saveReply`, `releaseKey`; `post`, `balances` (and `ACCOUNTS`, ready) |
| `api/src/routes/payments.ts` | `webhookRouter` and `paymentsRouter` with their three routes: TODOs |
| `api/tests/fakeMockPay.ts` | `FakeMockPay`: the fields ready, the methods TODOs |
| `api/tests/*.test.ts` | `money`, `orderStates`, `orders`, `webhooks` (with README section 5's example as a string), `idempotency`, `ledger`, `refund`, `duplicates`, `lateEvents`, `timeouts`, `partialRefunds`: `test.todo` plans |
| `docs/payments.md` | two Mermaid outlines for task 8 |

## Copy it in (task 8)

Run `git -C ~/mern-v3-kit pull`. Then, in Git Bash, in task 8's folder, after you copied `railseat/` from P5:

```bash
cp -rn ~/mern-v3-kit/starters/p06-railseat-payments/{api,docs} railseat/
```

`-n` never overwrites a file you have. The add-on needs no new package: `npm test` passes as soon as it is in (the new tests are `todo`).

## Lines to add to your own files

All in `railseat/api/`, each when its task comes.

- **Task 8.** `src/models/booking.ts`: `farePaise`, the status `pending_payment`, and the partial unique index widened to `status: { $in: ["pending_payment", "confirmed"] }`. `src/services/booking.ts`: `bookSeat` saves `fareFor()` of the seat's coach class and starts as `pending_payment`. `src/schemas.ts`: add `pending_payment` to your booking reply's status type. `src/errors.ts`: `InvalidMove` (409), in the error handler. Tests that expected `confirmed` right after booking now expect `pending_payment`.
- **Every task that adds a model** (8: `Order`, `Payment`; 11: `WebhookEvent`, `IdempotencyKey`; 12: `LedgerEntry`): in `tests/setup.ts`, `await <Model>.init()` in `beforeAll`, so the unique indexes exist before a test (the duplicate tests depend on them). If your `beforeEach` empties models one by one, empty the new ones too.
- **Task 9.** `src/errors.ts`: `GatewayError` (502, with MockPay's message), `GatewayTimeout` (504), and `NotPayable` (409) for a booking that is not `pending_payment`; all in the error handler. `src/schemas.ts`: `orderIn` (`{ pnr }`). `src/app.ts`: `app.use(paymentsRouter)` below `app.use(currentUser)`. `.env.example`: `MOCKPAY_URL`, `MOCKPAY_API_KEY`, `PAYMENT_RETURN_URL`.
- **Task 10.** `src/app.ts`: `app.use(webhookRouter)` **above** `app.use(express.json())` (and above `currentUser`). `vitest.config.ts`: add `MOCKPAY_WEBHOOK_SECRET: "mockpay_test_secret"` to `test.env`. `.env.example`: `MOCKPAY_WEBHOOK_SECRET`. `tests/permissions.test.ts`: `"POST /payments/webhook"` in `PUBLIC_ROUTES`; `docs/permissions.md`: its row.
- **Task 11.** `src/errors.ts`: `IdempotencyConflict` (409), and `MissingIdempotencyKey` (400) for a missing `Idempotency-Key`; both in the error handler.
- **Task 12.** `src/routes/admin.ts` (behind your `requireRole("admin")`): add these two routes, which you write:
  ```ts
  /** GET /admin/ledger: { accounts, total } from balances(). */
  adminRouter.get("/admin/ledger", async (req, res) => {
    throw new Error("TODO(task 12): write GET /admin/ledger");
  });
  /** POST /admin/settlements/import?date=YYYY-MM-DD: importSettlement(date). */
  adminRouter.post("/admin/settlements/import", async (req, res) => {
    throw new Error("TODO(task 12): write POST /admin/settlements/import");
  });
  ```
- **Task 13.** `src/routes/bookings.ts`: `DELETE /bookings/:pnr` calls `refundBooking` when the booking has a captured payment, so the web app's Cancel button refunds.
- **Task 14.** `tests/helpers.ts`: add this function, which you write:
  ```ts
  /** A body shaped like MockPay's events, and its "sha256=" signature from your sign(). */
  export function signedEvent(type: string, data: Record<string, unknown>): { body: string; signature: string } {
    throw new Error("TODO(task 14): write signedEvent");
  }
  ```

## Run it

MockPay: `docker compose up --build -d` in `~/mern-v3-kit/mockpay/` (port 9090, dashboard http://localhost:9090/dashboard). It sends webhooks to `http://host.docker.internal:3000/payments/webhook`, so run your API on 3000. In `railseat/api/`, with the lab's `mongo` profile up:

```bash
npm run dev          # RailSeat API on http://localhost:3000
npm test             # the new tests show as todo until you write them
npm run typecheck
```

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 8 | `money.ts`, `services/orderStates.ts`, `models/order.ts`, `models/payment.ts`, `docs/payments.md`, `tests/money.test.ts`, `tests/orderStates.test.ts` | the money helpers; the move tables and `move()`; both models with validators; both diagrams; the tests |
| 9 | `services/mockpay.ts`, `services/payments.ts`, `routes/payments.ts`, `tests/fakeMockPay.ts`, `tests/orders.test.ts` | `createOrder`, `getMockPay`, `setMockPay`; `startCheckout`; `POST /payments/orders`; the fake's `createOrder`; 2 tests |
| 10 | `services/mockpay.ts`, `services/payments.ts`, `routes/payments.ts`, `tests/webhooks.test.ts` | `sign`, `isValidSignature`; `handleEvent`; the webhook route; 3 tests |
| 11 | `models/webhookEvent.ts`, `models/idempotencyKey.ts`, `services/idempotency.ts`, `services/payments.ts`, `routes/payments.ts`, `tests/idempotency.test.ts` | both models; the four functions; the event as the first write; the key on orders; 3 tests |
| 12 | `models/ledgerEntry.ts`, `services/ledger.ts`, `services/mockpay.ts`, `services/payments.ts`, `tests/fakeMockPay.ts`, `tests/ledger.test.ts`, your `routes/admin.ts` | the model; `post`, `balances`; `getSettlement`; the capture posting and `importSettlement`; the fake's report; 4 tests; both admin routes |
| 13 | `services/mockpay.ts`, `services/payments.ts`, `routes/payments.ts`, `tests/fakeMockPay.ts`, `tests/refund.test.ts` | `refund`; `refundBooking` and `refund.processed`; the refund route; the fake's `refund`; 3 tests |
| 14 | `tests/fakeMockPay.ts`, your `tests/helpers.ts`, `tests/duplicates.test.ts`, `lateEvents.test.ts`, `timeouts.test.ts`, `partialRefunds.test.ts` | `failNext`; `signedEvent`; 2, 2, 1 and 2 tests |

Task 15, the wrap-up, has no TODO: you write `railseat/README.md` and `EXPLAIN.md`. Tasks 1 to 7 are learn cards and the concept check.

Search for `TODO(task` in VS Code (Ctrl+Shift+F) to see what is left. When a `test.todo` becomes a real test, write it with `test(...)`.

## What you still write yourself

Every TODO above, the lines in your own files, and your `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`. From task 9 on, copy your own `railseat/` forward with `tar`, as in P1:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```
