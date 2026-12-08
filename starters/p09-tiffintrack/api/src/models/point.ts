// Every accepted GPS point, kept in a MongoDB time series collection.

import mongoose from "mongoose";

const pointSchema = new mongoose.Schema(
  {
    // TODO(task 16): ts (a Date), rider (the rider's number), seq, and location
    //   (a GeoJSON Point, [lng, lat]).
  },
  {
    // TODO(task 16): the timeseries option: timeField ts, metaField rider,
    //   granularity seconds. A time series collection allows no unique index.
  },
);

export const Point = mongoose.model("Point", pointSchema);
