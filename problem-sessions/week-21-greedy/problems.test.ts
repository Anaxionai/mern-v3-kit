// Tests for the week 21 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-21

import { describe, expect, test } from "vitest";

import { mostBookings, mostVideos } from "./problems.ts";

type Pair = [number, number];

/** `items` repeated `times` times, one after another. */
function repeat<T>(items: T[], times: number): T[] {
  return Array.from({ length: times }, () => items).flat() as T[];
}

// 3,000 uploads: 1,000 each of 10, 20 and 30 minutes, mixed together.
// 25,000 minutes fit all 1,000 ten-minute uploads (10,000 minutes) and 750 twenty-minute uploads (15,000 minutes).
const MIXED_UPLOADS = repeat([10, 30, 20], 1000);

// 2,932 requests. Each request lasts at least 1 hour and the week has 168 hours, so 168 is the most possible.
// The 168 one-hour requests reach that. The other requests last 2, 3, 5, 8, 13 or 168 hours.
const ONE_HOUR: Pair[] = Array.from({ length: 168 }, (_, hour): Pair => [hour, hour + 1]);
const LONGER: Pair[] = [2, 3, 5, 8, 13].flatMap((length) =>
  Array.from({ length: 168 - length }, (_, hour): Pair => [hour, hour + length]),
);
const WHOLE_WEEK: Pair[] = [[0, 168], ...repeat<Pair>([...LONGER, ...ONE_HOUR.toReversed()], 3)];

describe("mostVideos", () => {
  test.each([
    { name: "readme-1-exact-fit", lengths: [12, 5, 30, 8], freeMinutes: 25, expected: 3 },
    { name: "readme-2-longest-first-is-worse", lengths: [40, 10, 10, 25], freeMinutes: 50, expected: 3 },
    { name: "readme-3-nothing-fits", lengths: [60, 45], freeMinutes: 30, expected: 0 },
    { name: "readme-4-empty-queue", lengths: [], freeMinutes: 100, expected: 0 },
    { name: "one-upload-fits", lengths: [15], freeMinutes: 15, expected: 1 },
    { name: "one-upload-too-long", lengths: [15], freeMinutes: 14, expected: 0 },
    { name: "no-free-minutes", lengths: [7, 7, 7, 7], freeMinutes: 0, expected: 0 },
    { name: "everything-fits", lengths: [5, 50, 5, 50, 5], freeMinutes: 200, expected: 5 },
    { name: "larger-3000-uploads", lengths: MIXED_UPLOADS, freeMinutes: 25_000, expected: 1750 },
  ] as { name: string; lengths: number[]; freeMinutes: number; expected: number }[])(
    "$name",
    ({ lengths, freeMinutes, expected }) => {
      const before = [...lengths];
      expect(mostVideos(lengths, freeMinutes)).toBe(expected);
      expect(lengths, "Do not change the array `lengths`.").toEqual(before);
    },
  );
});

describe("mostBookings", () => {
  test.each([
    { name: "readme-1-touching-is-fine", requests: [[0, 10], [2, 4], [4, 8], [9, 12]], expected: 3 },
    { name: "readme-2-shortest-first-is-wrong", requests: [[0, 6], [5, 8], [7, 14]], expected: 2 },
    { name: "readme-3-earliest-start-is-wrong", requests: [[0, 50], [1, 3], [3, 5]], expected: 2 },
    { name: "readme-4", requests: [[20, 30], [5, 25], [28, 40], [30, 36]], expected: 2 },
    { name: "readme-5-empty-array", requests: [], expected: 0 },
    { name: "one-request", requests: [[10, 20]], expected: 1 },
    { name: "same-request-three-times", requests: [[10, 20], [10, 20], [10, 20]], expected: 1 },
    { name: "whole-week-request", requests: [[0, 168], [0, 1], [167, 168]], expected: 2 },
    { name: "larger-2932-requests", requests: WHOLE_WEEK, expected: 168 },
  ] as { name: string; requests: Pair[]; expected: number }[])("$name", ({ requests, expected }) => {
    const before = structuredClone(requests);
    expect(mostBookings(requests)).toBe(expected);
    expect(requests, "Do not change the array `requests`.").toEqual(before);
  });
});
