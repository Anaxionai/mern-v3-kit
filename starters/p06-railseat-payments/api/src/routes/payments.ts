// Payment routes. STARTER.md says where to mount each router in src/app.ts.

import { Router } from "express";

/**
 * Public: its guard is the signature, not a token. Mount it before
 * app.use(express.json()) (task 10).
 */
export const webhookRouter = Router();

/**
 * POST /payments/webhook.
 * TODO(task 10): give this route express.raw({ type: "application/json" }), so
 *   req.body is the Buffer MockPay signed. A bad X-MockPay-Signature: 400 { error }
 *   and change nothing. Only then JSON.parse the bytes and answer
 *   200 with handleEvent(event) ({ status: "processed" }, "duplicate" or "ignored").
 */
webhookRouter.post("/payments/webhook", async (req, res) => {
  throw new Error("TODO(task 10): write POST /payments/webhook");
});

/** Behind currentUser: mount it below app.use(currentUser) (task 9). */
export const paymentsRouter = Router();

/**
 * POST /payments/orders { pnr } (Zod orderIn): 201 with startCheckout(...).
 * TODO(task 11): require an Idempotency-Key header, or throw your
 *   MissingIdempotencyKey (400). claimKey() with requestHash(method, path, body);
 *   a saved reply is sent again with the header Idempotent-Replayed: true. If the
 *   work fails, releaseKey() and throw.
 */
paymentsRouter.post("/payments/orders", async (req, res) => {
  throw new Error("TODO(task 9): write POST /payments/orders");
});

/**
 * POST /bookings/:pnr/refund: refundBooking(...) with the same Idempotency-Key
 * handling as /payments/orders.
 */
paymentsRouter.post("/bookings/:pnr/refund", async (req, res) => {
  throw new Error("TODO(task 13): write POST /bookings/:pnr/refund");
});
