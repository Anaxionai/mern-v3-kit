// Tests for the week 26 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-26

import { describe, expect, test } from "vitest";

import { countStretches, slowestSpeed } from "./problems.ts";

// 2,000 days that switch between +100 and -100, starting with +100.
const UP_DOWN = Array.from({ length: 2000 }, (_, k) => (k % 2 === 0 ? 100 : -100));

// 2,000 days with changes from -100 to 100 paise.
const MIXED_DAYS = Array.from({ length: 2000 }, (_, k) => ((k * 37) % 201) - 100);

// 2,000 videos from 1 to 997 minutes long.
const LONG_QUEUE = Array.from({ length: 2000 }, (_, k) => ((k * 53) % 997) + 1);

describe("countStretches", () => {
  test.each([
    { name: "readme-1", changes: [300, -300, 300, -300], target: 0, expected: 4 },
    { name: "readme-2", changes: [500, 200, -200, 700], target: 700, expected: 3 },
    { name: "readme-3-no-stretch", changes: [100, 100], target: 300, expected: 0 },
    { name: "readme-4-no-days", changes: [], target: 0, expected: 0 },
    { name: "one-day-matches", changes: [250], target: 250, expected: 1 },
    { name: "one-day-does-not-match", changes: [250], target: 0, expected: 0 },
    { name: "every-stretch-of-zeros", changes: [0, 0, 0], target: 0, expected: 6 },
    { name: "negative-target", changes: [-100, -200, 300, -300], target: -300, expected: 3 },
    { name: "larger-2000-days-up-and-down", changes: UP_DOWN, target: 0, expected: 1_000_000 },
    { name: "larger-2000-mixed-days", changes: MIXED_DAYS, target: 150, expected: 5240 },
  ] as { name: string; changes: number[]; target: number; expected: number }[])(
    "$name",
    ({ changes, target, expected }) => {
      const before = [...changes];
      expect(countStretches(changes, target)).toBe(expected);
      expect(changes, "Do not change the array `changes`.").toEqual(before);
    },
  );
});

describe("slowestSpeed", () => {
  test.each([
    { name: "readme-1", videos: [12, 45, 30, 8], hours: 7, expected: 15 },
    { name: "readme-2-one-hour-each", videos: [12, 45, 30, 8], hours: 4, expected: 45 },
    { name: "readme-3-plenty-of-time", videos: [12, 45, 30, 8], hours: 100, expected: 1 },
    { name: "readme-4-one-video", videos: [60], hours: 4, expected: 15 },
    { name: "readme-5-empty-queue", videos: [], hours: 5, expected: 0 },
    { name: "one-minute-one-hour", videos: [1], hours: 1, expected: 1 },
    { name: "one-very-long-video", videos: [1_000_000], hours: 3, expected: 333_334 },
    { name: "equal-videos", videos: [90, 90, 90], hours: 6, expected: 45 },
    { name: "huge-number-of-hours", videos: [5, 5], hours: 1_000_000, expected: 1 },
    { name: "larger-2000-videos", videos: LONG_QUEUE, hours: 3000, expected: 498 },
  ] as { name: string; videos: number[]; hours: number; expected: number }[])(
    "$name",
    ({ videos, hours, expected }) => {
      const before = [...videos];
      expect(slowestSpeed(videos, hours)).toBe(expected);
      expect(videos, "Do not change the array `videos`.").toEqual(before);
    },
  );
});
