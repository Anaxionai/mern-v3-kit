// Checkout, webhook events, refunds and the settlement import.

import type { Types } from "mongoose";

/** The signed-in user (res.locals.user from your P5 currentUser). */
export type Caller = { _id: Types.ObjectId; role: string };

/** The reply of POST /payments/orders. */
export type OrderOut = {
  order_id: string;
  checkout_url: string;
  amount_paise: number;
};

/** A MockPay webhook body, once its signature is checked (README section 4). */
export type MockPayEvent = {
  id: string;
  type: string;
  created_at?: string;
  data: {
    order_id: string;
    payment_id: string;
    amount_paise: number;
    status: string;
    reason?: string;
    refund_id?: string;
  };
};

/**
 * POST /payments/orders.
 * TODO(task 9): load the booking with your P5 ownership check; it must be
 *   pending_payment, or throw your NotPayable (409). Call getMockPay().createOrder()
 *   with amount_paise from the booking's farePaise (never from the request),
 *   currency INR, receipt (the PNR) and return_url (PAYMENT_RETURN_URL). Save an
 *   Order (created, MockPay's id as gatewayOrderId) only after MockPay answered.
 *   Return { order_id, checkout_url, amount_paise }.
 * TODO(task 11): pass the key `booking-<PNR>` to createOrder, and save the reply with
 *   saveReply(...) in the same transaction as the new Order.
 */
export async function startCheckout(
  user: Caller,
  pnr: string,
  idemKey: string,
): Promise<OrderOut> {
  throw new Error("TODO(task 9): write startCheckout");
}

/**
 * Handle one verified event; the route answers 200 with what this returns.
 * TODO(task 10): payment.captured: in one transaction, find the order by
 *   data.order_id, add a captured Payment, move() the order to paid, confirm the
 *   booking. payment.failed: add a failed Payment with its reason; the order stays
 *   created. Other events and unknown orders: log them and answer 200.
 * TODO(task 11): the first write of the transaction is WebhookEvent.create([{ eventId,
 *   type }], { session }). Catch code 11000 around the transaction: { status: "duplicate" }.
 * TODO(task 12): post the capture to the ledger in the same transaction.
 * TODO(task 13): refund.processed: record the event and change nothing else.
 */
export async function handleEvent(
  event: MockPayEvent,
): Promise<{ status: string }> {
  throw new Error("TODO(task 10): write handleEvent");
}

/**
 * POST /admin/settlements/import?date=YYYY-MM-DD.
 * TODO(task 12): getMockPay().getSettlement(date), then in one transaction post
 *   fees:<date> (debit gateway_fees, credit mockpay_clearing, fees_paise) and
 *   payout:<date> (debit bank, credit mockpay_clearing, net_payout_paise; swap the
 *   accounts when it is negative). Skip amounts of 0 and any txnKey that exists.
 */
export async function importSettlement(
  date: string,
): Promise<{ posted: string[] }> {
  throw new Error("TODO(task 12): write importSettlement");
}

/**
 * POST /bookings/:pnr/refund, and DELETE /bookings/:pnr for a paid booking.
 * TODO(task 13): only a confirmed booking with a captured payment, else 409.
 *   fee = Math.floor(farePaise * 25 / 100), refund = farePaise - fee. Call
 *   getMockPay().refund(..., `refund-<PNR>`) first (an error or a time-out changes
 *   nothing). Then in one transaction: refundedPaise, move() the payment and the
 *   order, cancel the booking and free its seat, post refund:<refund id> and
 *   cancel-fee:<order id>.
 */
export async function refundBooking(
  user: Caller,
  pnr: string,
  idemKey?: string,
): Promise<{ refund_paise: number; fee_paise: number }> {
  throw new Error("TODO(task 13): write refundBooking");
}
