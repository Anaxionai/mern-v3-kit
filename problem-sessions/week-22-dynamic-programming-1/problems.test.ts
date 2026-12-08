// Tests for the week 22 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-22

import { describe, expect, test } from "vitest";

import { bestPay, waysToClimb } from "./problems.ts";

// 2,000 shifts in 400 blocks of [600, 100, 100, 600, 0]. Each block pays at most 1200 (its two 600 shifts).
// The 0 between blocks keeps the 600 shifts of next-door blocks apart, so the best is 400 x 1200.
const LONG_DAY = Array.from({ length: 400 }, () => [600, 100, 100, 600, 0]).flat();

describe("waysToClimb", () => {
  test.each([
    { name: "readme-1", steps: 4, broken: [], expected: 5n },
    { name: "readme-2-one-broken-step", steps: 5, broken: [3], expected: 2n },
    { name: "readme-3-two-broken-steps-in-a-row", steps: 3, broken: [1, 2], expected: 0n },
    { name: "readme-4-no-steps", steps: 0, broken: [], expected: 1n },
    { name: "one-step", steps: 1, broken: [], expected: 1n },
    { name: "top-step-broken", steps: 6, broken: [6], expected: 0n },
    { name: "first-step-broken", steps: 2, broken: [1], expected: 1n },
    { name: "larger-30-steps", steps: 30, broken: [], expected: 1_346_269n },
    { name: "larger-30-steps-3-broken", steps: 30, broken: [7, 15, 23], expected: 28_561n },
    // Added in the TypeScript port: above about 77 steps a `number` rounds the count.
    { name: "larger-90-steps-needs-bigint", steps: 90, broken: [], expected: 4_660_046_610_375_530_309n },
  ] as { name: string; steps: number; broken: number[]; expected: bigint }[])(
    "$name",
    ({ steps, broken, expected }) => {
      const before = [...broken];
      expect(waysToClimb(steps, broken)).toBe(expected);
      expect(broken, "Do not change the array `broken`.").toEqual(before);
    },
  );
});

describe("bestPay", () => {
  test.each([
    { name: "readme-1", shifts: [300, 500, 450, 200], expected: 750 },
    { name: "readme-2-best-shift-first-is-wrong", shifts: [500, 600, 500], expected: 1000 },
    { name: "readme-3-skip-two-in-a-row", shifts: [600, 100, 100, 600], expected: 1200 },
    { name: "readme-4-one-shift", shifts: [450], expected: 450 },
    { name: "readme-5-no-shifts", shifts: [], expected: 0 },
    { name: "no-pay-at-all", shifts: [0, 0, 0], expected: 0 },
    { name: "five-shifts", shifts: [200, 900, 300, 50, 400], expected: 1300 },
    { name: "two-shifts", shifts: [700, 800], expected: 800 },
    { name: "larger-2000-shifts", shifts: LONG_DAY, expected: 480_000 },
  ] as { name: string; shifts: number[]; expected: number }[])("$name", ({ shifts, expected }) => {
    const before = [...shifts];
    expect(bestPay(shifts)).toBe(expected);
    expect(shifts, "Do not change the array `shifts`.").toEqual(before);
  });
});
