// The order and payment state machines (task 8). Statuses change only through move().

export type OrderStatus = "created" | "paid" | "cancelled";
export type PaymentStatus =
  "captured" | "failed" | "partially_refunded" | "refunded";

// TODO(task 8): every allowed move, and nothing else. Orders: created to paid or
//   cancelled, paid to cancelled. Payments: captured to partially_refunded or
//   refunded, partially_refunded to either. failed is final.
export const ORDER_MOVES: Record<OrderStatus, OrderStatus[]> = {
  created: [],
  paid: [],
  cancelled: [],
};
export const PAYMENT_MOVES: Record<PaymentStatus, PaymentStatus[]> = {
  captured: [],
  failed: [],
  partially_refunded: [],
  refunded: [],
};

/**
 * Return `to` when `moves[from]` lists it; any other move throws your InvalidMove
 * (409, in src/errors.ts). Use it as move(ORDER_MOVES, order.status, "paid").
 */
export function move<S extends string>(
  moves: Record<S, S[]>,
  from: S,
  to: S,
): S {
  throw new Error("TODO(task 8): write move");
}
