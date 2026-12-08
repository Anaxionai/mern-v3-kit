// A MockPay that never leaves the test. Every test calls setMockPay(fake) in a
// beforeEach, so no test reaches the real MockPay.

import type {
  CreateOrderInput,
  GatewayOrder,
  GatewayRefund,
  MockPay,
  Settlement,
} from "../src/services/mockpay.ts";

export class FakeMockPay implements MockPay {
  /** Every call, with its key, in order. */
  calls: { method: string; input: unknown; key: string }[] = [];
  /** Task 14: the next call throws your GatewayTimeout ("timeout") or GatewayError ("error"). */
  failNext: "timeout" | "error" | null = null;
  /** Task 12: what getSettlement() returns; a test sets it. */
  settlement: Settlement = {
    date: "",
    captured_paise: 0,
    refunded_paise: 0,
    fees_paise: 0,
    net_payout_paise: 0,
  };

  /** TODO(task 9): record the call, then return { id: "order_fake_1", checkout_url, amount_paise, status: "created" }. */
  async createOrder(
    input: CreateOrderInput,
    key: string,
  ): Promise<GatewayOrder> {
    throw new Error("TODO(task 9): write FakeMockPay.createOrder");
  }

  /** TODO(task 12): record the call and return this.settlement with the date. */
  async getSettlement(date: string): Promise<Settlement> {
    throw new Error("TODO(task 12): write FakeMockPay.getSettlement");
  }

  /** TODO(task 13): record the call and return a processed refund such as "rfnd_fake_1". */
  async refund(
    paymentId: string,
    amountPaise: number,
    key: string,
  ): Promise<GatewayRefund> {
    throw new Error("TODO(task 13): write FakeMockPay.refund");
  }
}
// TODO(task 14): before each method returns, honour failNext (then set it back to null).
