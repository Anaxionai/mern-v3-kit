// RailSeat's client for MockPay (the kit's mockpay/README.md is the reference).
// Tests swap in a fake with setMockPay(), so no test calls the real MockPay.

/** POST /v1/orders body. All money in whole paise. */
export type CreateOrderInput = {
  amount_paise: number;
  currency: "INR";
  receipt: string;
  return_url?: string;
};
/** The fields RailSeat reads from MockPay's order. */
export type GatewayOrder = {
  id: string;
  checkout_url: string;
  amount_paise: number;
  status: string;
};
/** The fields RailSeat reads from MockPay's refund. */
export type GatewayRefund = {
  id: string;
  payment_id: string;
  amount_paise: number;
  status: string;
};
/** GET /v1/settlements?date= (README section 7). */
export type Settlement = {
  date: string;
  captured_paise: number;
  refunded_paise: number;
  fees_paise: number;
  net_payout_paise: number;
};

export interface MockPay {
  /** Task 9. `key` goes in the Idempotency-Key header (task 11: `booking-<PNR>`). */
  createOrder(input: CreateOrderInput, key: string): Promise<GatewayOrder>;
  /** Task 12. */
  getSettlement(date: string): Promise<Settlement>;
  /** Task 13. Posts payment_id and amount_paise to /v1/refunds with `key` (`refund-<PNR>`). */
  refund(
    paymentId: string,
    amountPaise: number,
    key: string,
  ): Promise<GatewayRefund>;
}

// TODO(task 9): each call uses fetch on MOCKPAY_URL with `Authorization: Bearer
//   <MOCKPAY_API_KEY>` and signal: AbortSignal.timeout(5000). A TimeoutError becomes
//   your GatewayTimeout (504); a MockPay error reply ({ error: { code, message } })
//   becomes your GatewayError (502) with MockPay's message.
export const httpMockPay: MockPay = {
  async createOrder(input, key) {
    throw new Error("TODO(task 9): write createOrder (POST /v1/orders)");
  },
  async getSettlement(date) {
    throw new Error(
      "TODO(task 12): write getSettlement (GET /v1/settlements?date=)",
    );
  },
  async refund(paymentId, amountPaise, key) {
    throw new Error("TODO(task 13): write refund (POST /v1/refunds)");
  },
};

/** The MockPay client the app uses now: httpMockPay unless a test set another. */
export function getMockPay(): MockPay {
  throw new Error("TODO(task 9): write getMockPay");
}

/** Use this client from now on (tests: setMockPay(new FakeMockPay())). */
export function setMockPay(client: MockPay): void {
  throw new Error("TODO(task 9): write setMockPay");
}

/**
 * "sha256=" plus the HMAC-SHA256 hex digest of the raw bytes, keyed with
 * MOCKPAY_WEBHOOK_SECRET (createHmac from node:crypto).
 */
export function sign(raw: Buffer | string): string {
  throw new Error("TODO(task 10): write sign");
}

/**
 * True when the X-MockPay-Signature header equals sign(raw). Compare with
 * crypto.timingSafeEqual, and only once the two lengths match (it throws otherwise).
 */
export function isValidSignature(
  raw: Buffer,
  header: string | undefined,
): boolean {
  throw new Error("TODO(task 10): write isValidSignature");
}
