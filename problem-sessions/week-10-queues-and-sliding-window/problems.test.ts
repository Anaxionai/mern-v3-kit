// Tests for the week 10 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-10

import { describe, expect, test } from "vitest";

import { clicksInLastMinute, longestWithinLimit } from "./problems.ts";

// 2,000 clicks, one every second. After the first minute, every count is 60.
const ONE_PER_SECOND: number[] = Array.from({ length: 2000 }, (_, second) => second);
const ONE_PER_SECOND_COUNTS: number[] = Array.from({ length: 2000 }, (_, position) => Math.min(position + 1, 60));

// 2,000 days of 100 paise each. A limit of 50000 paise fits 500 days.
const EVEN_SPENDS: number[] = Array<number>(2000).fill(100);

describe("clicksInLastMinute", () => {
  test.each([
    { name: "readme-1", times: [0, 10, 59, 60, 125], expected: [1, 2, 3, 3, 1] },
    { name: "readme-2-same-second", times: [30, 30, 30], expected: [1, 2, 3] },
    { name: "readme-3-far-apart", times: [0, 100, 200], expected: [1, 1, 1] },
    { name: "readme-4-empty-array", times: [], expected: [] },
    { name: "one-click", times: [42], expected: [1] },
    { name: "59-seconds-apart-both-count", times: [0, 59], expected: [1, 2] },
    { name: "60-seconds-apart-first-has-left", times: [0, 60], expected: [1, 1] },
    { name: "pairs-in-the-same-second", times: [5, 5, 70, 70], expected: [1, 2, 1, 2] },
    { name: "largest-times", times: [999_999_999, 1_000_000_000], expected: [1, 2] },
    { name: "larger-2000-clicks", times: ONE_PER_SECOND, expected: ONE_PER_SECOND_COUNTS },
  ])("$name", ({ times, expected }) => {
    expect(clicksInLastMinute(times)).toEqual(expected);
  });
});

describe("longestWithinLimit", () => {
  test.each([
    { name: "readme-1", spends: [20000, 5000, 15000, 40000, 10000, 10000, 5000], limit: 30000, expected: 3 },
    { name: "readme-2-all-days-fit", spends: [1000, 1000, 1000], limit: 5000, expected: 3 },
    { name: "readme-3-no-day-fits", spends: [60000, 75000], limit: 50000, expected: 0 },
    { name: "readme-4-empty-array", spends: [], limit: 10000, expected: 0 },
    { name: "one-day-fits", spends: [4000], limit: 5000, expected: 1 },
    { name: "one-day-too-dear", spends: [6000], limit: 5000, expected: 0 },
    { name: "zero-limit-and-zero-days", spends: [0, 0, 500, 0], limit: 0, expected: 2 },
    { name: "same-spend-every-day", spends: [3000, 3000, 3000, 3000, 3000], limit: 9000, expected: 3 },
    { name: "best-run-at-the-start", spends: [1000, 2000, 3000, 50000, 1000], limit: 6000, expected: 3 },
    { name: "larger-2000-days", spends: EVEN_SPENDS, limit: 50000, expected: 500 },
  ])("$name", ({ spends, limit, expected }) => {
    expect(longestWithinLimit(spends, limit)).toBe(expected);
  });
});
