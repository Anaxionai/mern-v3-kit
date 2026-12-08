// The PaisaLens data model: a Transaction class and a Subscription.
// Type stripping runs only TypeScript it can erase: no enum and no
// parameter properties (constructor(private x: number)).

// TODO(task 15): export a union type TxKind for the two kinds of transaction,
//   money out ("debit") and money in ("credit").

/**
 * The nine fields of one transaction.
 * TODO(task 15): add date (a Date), kind (a TxKind), narration, upiRef,
 *   merchant and category (strings), and debitPaise, creditPaise and
 *   balancePaise (numbers).
 */
// Delete the next line when the interface has its fields (task 15).
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TransactionData {}

/** One good row of the statement, as a class with its own methods. */
export class Transaction {
  // TODO(task 15): declare the same nine fields here, above the constructor.

  constructor(data: TransactionData) {
    // TODO(task 15): copy each field: this.date = data.date; and so on.
  }

  /** "2026-01" for a date in January 2026, from the date's ISO text. */
  month(): string {
    throw new Error("TODO(task 15): write month");
  }

  /** true when money left the account: use the kind. */
  isDebit(): boolean {
    throw new Error("TODO(task 15): write isDebit");
  }
}

/**
 * A payment that repeats every month.
 * TODO(task 22): add merchant and amountPaise, everyDays and count (numbers),
 *   and lastDate and nextDate (Dates).
 */
// Delete the next line when the interface has its fields (task 22).
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Subscription {}
