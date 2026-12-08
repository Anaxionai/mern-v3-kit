// The duplicate check and the point history.

/** The body of one point, after pointIn has checked it. */
export type PointIn = { seq: number; lat: number; lng: number; ts: string };

/**
 * True when seq is higher than the last seq this rider sent, and remember it
 * in the sorted set riders:last_seq (member = rider id, score = seq).
 * TODO(task 10): first the simple way (zscore, compare, then zadd), and see the
 *   race test fail; then one atomic command that answers 1 only for a higher seq.
 *   Edge cases: a rider never seen before is new; the same seq twice is not.
 */
export async function isNewPoint(
  riderId: number,
  seq: number,
): Promise<boolean> {
  throw new Error("TODO(task 10): write isNewPoint");
}

/**
 * Store an accepted point in the points time series (location as GeoJSON,
 * [lng, lat]) and upsert the rider: $set location and lastSeq, $setOnInsert free: true.
 * TODO(task 16): write it, and call it only for new points.
 */
export async function storePoint(
  riderId: number,
  point: PointIn,
): Promise<void> {
  throw new Error("TODO(task 16): write storePoint");
}
