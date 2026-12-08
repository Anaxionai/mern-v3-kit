// Finding and claiming riders by place.
// GeoJSON is [longitude, latitude]; distances are in metres.

import type mongoose from "mongoose";

/**
 * Riders within maxM metres of (lat, lng), nearest first.
 * TODO(task 17): Rider.find with location $near ($geometry: a Point at
 *   [lng, lat], $maxDistance: maxM). It needs the 2dsphere index.
 */
export async function ridersNear(lat: number, lng: number, maxM: number) {
  throw new Error("TODO(task 17): write ridersNear");
}

/**
 * Up to `limit` free riders within 5 km of (lat, lng), nearest first, each with
 * distance_m.
 * TODO(task 20): Rider.aggregate with $geoNear first (near, distanceField
 *   "distance_m", maxDistance 5000, query { free: true }), then $limit.
 */
export async function nearestFreeRiders(
  lat: number,
  lng: number,
  limit: number,
) {
  throw new Error("TODO(task 20): write nearestFreeRiders");
}

/**
 * Claim a free rider for an order with one conditional update that filters on
 * free: true. True only if this call made the rider busy (modifiedCount 1).
 * TODO(task 20): write it. Two orders at once must never claim the same rider.
 */
export async function claimRider(
  riderId: number,
  orderId: mongoose.Types.ObjectId,
): Promise<boolean> {
  throw new Error("TODO(task 20): write claimRider");
}
