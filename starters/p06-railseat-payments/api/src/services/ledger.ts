// The double-entry ledger (task 12): every movement is two rows that sum to 0.

import type { ClientSession, Types } from "mongoose";

/** The only accounts RailSeat uses. */
export const ACCOUNTS = [
  "mockpay_clearing",
  "bank",
  "ticket_sales",
  "cancellation_fees",
  "gateway_fees",
] as const;

/**
 * One transfer: insert +amountPaise for `debit` and -amountPaise for `credit`, both
 * with this txnKey, in one insertMany(rows, { session }). An account not in
 * ACCOUNTS, or an amount of 0 or less: throw RangeError.
 */
export async function post(
  session: ClientSession,
  txnKey: string,
  debit: string,
  credit: string,
  amountPaise: number,
  orderId?: Types.ObjectId,
): Promise<void> {
  throw new Error("TODO(task 12): write post");
}

/** GET /admin/ledger: each account's balance from one $group, and their total (0). */
export async function balances(): Promise<{
  accounts: Record<string, number>;
  total: number;
}> {
  throw new Error("TODO(task 12): write balances");
}
