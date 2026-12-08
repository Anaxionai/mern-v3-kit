// Distances and arrival estimates (task 21).

/** One stored point, as averageSpeedKmh needs it. */
export type TimedPoint = { ts: Date; lat: number; lng: number };

/**
 * The distance in metres between two points on the Earth (the haversine
 * formula, Earth radius 6,371,000 m). Degrees must become radians first.
 * TODO(task 21): write it. (18, 73) to (19, 73) is about 111,195 m; a point to itself is 0.
 */
export function haversineM(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  throw new Error("TODO(task 21): write haversineM");
}

/**
 * The average speed in km/h: the distances between neighbouring points, divided
 * by the hours from the oldest ts to the newest (the points may come newest first).
 * TODO(task 21): write it. Fewer than 2 points gives 0.
 */
export function averageSpeedKmh(points: TimedPoint[]): number {
  throw new Error("TODO(task 21): write averageSpeedKmh");
}

/**
 * Whole minutes to cover distanceM at speedKmh, with a road factor of 1.3, rounded up.
 * TODO(task 21): write it. 2,600 m at 18 km/h gives 12.
 */
export function etaMinutes(distanceM: number, speedKmh: number): number {
  throw new Error("TODO(task 21): write etaMinutes");
}
