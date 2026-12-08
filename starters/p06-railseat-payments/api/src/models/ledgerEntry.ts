// One side of one money movement (task 12). Collection `ledgerentries`.
// Rows are never updated or deleted: a mistake is put right by a new transfer.

import { model, Schema } from "mongoose";

const ledgerEntrySchema = new Schema({
  // TODO(task 12): txnKey, account, amountPaise (a whole number, never 0: positive
  //   for the debit side, negative for the credit side), order (ref "Order") and
  //   createdAt (default Date.now).
});

// TODO(task 12): a unique index on { txnKey: 1, account: 1 }.

export const LedgerEntry = model("LedgerEntry", ledgerEntrySchema);
