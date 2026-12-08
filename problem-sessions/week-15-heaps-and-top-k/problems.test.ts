// Tests for the week 15 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-15

import { describe, expect, test } from "vitest";

import { giveSeats, topLinks } from "./problems.ts";

// 2,003 requests in a coach of 2,000 seats: fill every seat, cancel seat 1500,
// then two more bookings.
const FILL_THEN_CANCEL: number[] = [...Array<number>(2000).fill(0), 1500, 0, 0];
const FILL_THEN_CANCEL_SEATS: number[] = [...Array.from({ length: 2000 }, (_, i) => i + 1), 1500, -1];

// 5,050 clicks on 100 codes, mixed together. Code c000 has 1 click, c001 has
// 2 clicks, and so on up to c099 with 100 clicks.
const code = (i: number): string => `c${String(i).padStart(3, "0")}`;
const MANY_CLICKS: string[] = [];
for (let start = 0; start < 100; start++) {
  for (let i = start; i < 100; i++) {
    MANY_CLICKS.push(code(i));
  }
}
const TOP_TEN: string[] = Array.from({ length: 10 }, (_, i) => code(99 - i));

describe("giveSeats", () => {
  test.each([
    { name: "readme-1", seatCount: 3, requests: [0, 0, 0], expected: [1, 2, 3] },
    { name: "readme-2-cancelled-seat-again", seatCount: 3, requests: [0, 0, 1, 0, 0], expected: [1, 2, 1, 3] },
    { name: "readme-3-coach-full", seatCount: 1, requests: [0, 0], expected: [1, -1] },
    { name: "readme-4-no-requests", seatCount: 5, requests: [], expected: [] },
    { name: "one-seat", seatCount: 1, requests: [0, 1, 0], expected: [1, 1] },
    {
      name: "two-cancelled-seats",
      seatCount: 4,
      requests: [0, 0, 0, 0, 3, 1, 0, 0, 0],
      expected: [1, 2, 3, 4, 1, 3, -1],
    },
    { name: "same-seat-again-and-again", seatCount: 2, requests: [0, 0, 2, 0, 2, 0], expected: [1, 2, 2, 2] },
    { name: "many-bookings-when-full", seatCount: 2, requests: [0, 0, 0, 0], expected: [1, 2, -1, -1] },
    {
      name: "lower-seat-first",
      seatCount: 5,
      requests: [0, 0, 0, 0, 0, 4, 2, 0, 0],
      expected: [1, 2, 3, 4, 5, 2, 4],
    },
    { name: "larger-2003-requests", seatCount: 2000, requests: FILL_THEN_CANCEL, expected: FILL_THEN_CANCEL_SEATS },
  ])("$name", ({ seatCount, requests, expected }) => {
    expect(giveSeats(seatCount, requests)).toEqual(expected);
  });
});

describe("topLinks", () => {
  test.each([
    { name: "readme-1", clicks: ["dl7", "mb2", "dl7", "ch9", "mb2", "dl7"], k: 2, expected: ["dl7", "mb2"] },
    { name: "readme-2-tie-alphabetical", clicks: ["pq1", "ab3", "pq1", "ab3", "zz9"], k: 2, expected: ["ab3", "pq1"] },
    { name: "readme-3-fewer-codes-than-k", clicks: ["kl5", "kl5"], k: 3, expected: ["kl5"] },
    { name: "readme-4-empty-array", clicks: [], k: 10, expected: [] },
    { name: "one-click", clicks: ["x1"], k: 10, expected: ["x1"] },
    { name: "tie-for-the-only-place", clicks: ["b2", "a1", "b2", "a1"], k: 1, expected: ["a1"] },
    { name: "one-code-many-clicks", clicks: Array<string>(5).fill("go"), k: 1, expected: ["go"] },
    { name: "three-different-counts", clicks: ["c", "b", "b", "a", "a", "a"], k: 3, expected: ["a", "b", "c"] },
    { name: "all-tied", clicks: ["m", "k", "z", "a"], k: 4, expected: ["a", "k", "m", "z"] },
    { name: "larger-5050-clicks", clicks: MANY_CLICKS, k: 10, expected: TOP_TEN },
  ])("$name", ({ clicks, k, expected }) => {
    expect(topLinks(clicks, k)).toEqual(expected);
  });
});
