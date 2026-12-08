// One MockPay order per booking. Collection `orders`.

import { model, Schema } from "mongoose";

const orderSchema = new Schema(
  {
    // TODO(task 8): booking (an ObjectId with ref "Booking", unique: one order per
    //   booking), user (ref "User"), amountPaise (whole paise: min 1 and
    //   validate: Number.isSafeInteger), currency ("INR"), status (a Mongoose enum
    //   list: created, paid, cancelled; default created) and gatewayOrderId
    //   (MockPay's order id, unique).
  },
  { timestamps: true },
);

export const Order = model("Order", orderSchema);
