// A rider and their latest position. Their history lives in points.

import mongoose from "mongoose";

const riderSchema = new mongoose.Schema(
  {
    // TODO(task 16): _id (the rider's number, a Number), location (a GeoJSON
    //   Point: { type: "Point", coordinates: [lng, lat] }), free (default true),
    //   lastSeq, and order (the order's id, default null).
  },
  { timestamps: true },
);

// TODO(task 17): a 2dsphere index on location.

export const Rider = mongoose.model("Rider", riderSchema);
