// One payment attempt on an order. Collection `payments`.

import { model, Schema } from "mongoose";

const paymentSchema = new Schema(
  {
    // TODO(task 8): order (ref "Order"), gatewayPaymentId (MockPay's payment id,
    //   unique), amountPaise (whole paise, above 0), refundedPaise (default 0, from 0
    //   to amountPaise: a validator function that reads this.amountPaise), status
    //   (an enum list: captured, failed, partially_refunded, refunded) and reason.
  },
  { timestamps: true },
);

export const Payment = model("Payment", paymentSchema);
