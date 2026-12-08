// An order: who ordered what, from where, to where, and how far it has got.

import mongoose from "mongoose";

/** The four statuses, in order. */
export const STATUSES = ["placed", "picked_up", "nearby", "delivered"] as const;

const orderSchema = new mongoose.Schema({
  // TODO(task 11): customer { name }, status (one of STATUSES, default "placed")
  //   and timeline: an array of { status, at }.
  // TODO(task 16): items [{ name, qty }], restaurant { name, location },
  //   deliverTo { label, location } (each location a GeoJSON Point) and
  //   rider (the rider's number, default null). See docs/data-model.md.
});

export const Order = mongoose.model("Order", orderSchema);
