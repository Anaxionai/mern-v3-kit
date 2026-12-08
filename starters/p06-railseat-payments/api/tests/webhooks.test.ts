// The webhook signature (task 10).

import { test } from "vitest";

// MockPay README section 5's example, byte for byte. Keep it in a string: Prettier
// reformats .json files, which changes the bytes and breaks the signature.
export const EXAMPLE_BODY =
  '{"id":"evt_test","type":"payment.captured","created_at":"2026-11-10T15:45:30+05:30","data":{"order_id":"order_test","payment_id":"pay_test","amount_paise":125000,"status":"captured"}}';
export const EXAMPLE_SIGNATURE =
  "sha256=23700b83f23fd1091239618a650204c029bf32e6820d005a9595b0824a862844";

// TODO(task 10): post with .set("Content-Type", "application/json"),
//   .set("X-MockPay-Signature", ...) and .send(body): supertest sends a string as it is.
test.todo(
  "TODO(task 10): sign(EXAMPLE_BODY) equals EXAMPLE_SIGNATURE (secret mockpay_test_secret)",
);
test.todo(
  "TODO(task 10): with an order order_test of 125000 paise, the example gets 200 and the order is paid",
);
test.todo(
  "TODO(task 10): a changed body with the same signature gets 400 and changes nothing",
);
