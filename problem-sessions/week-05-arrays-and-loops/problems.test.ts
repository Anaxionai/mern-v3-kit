// Tests for the week 5 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-05

import { describe, expect, test } from "vitest";

import { ballsToReach, biggestRise } from "./problems.ts";

// 1,800 balls. Every 6 balls add 16 runs, so 250 groups of 6 balls add 4,000 runs.
const LONG_CHASE: number[] = Array.from({ length: 300 }, () => [0, 1, 2, 3, 4, 6]).flat();

// 1,800 days. The balance falls from 1500 to 501, drops to 0, then rises to 799.
const FALL_THEN_RISE: number[] = [
  ...Array.from({ length: 1000 }, (_, i) => 1500 - i),
  ...Array.from({ length: 800 }, (_, i) => i),
];

describe("ballsToReach", () => {
  test.each([
    { name: "readme-1-passes-the-target", runs: [1, 4, 0, 6, 2], target: 10, expected: 4 },
    { name: "readme-2-exactly-the-target", runs: [4, 6], target: 10, expected: 2 },
    { name: "readme-3-never-reaches", runs: [0, 1, 2, 0], target: 7, expected: -1 },
    { name: "readme-4-empty-array", runs: [], target: 5, expected: -1 },
    { name: "one-ball-reaches", runs: [6], target: 5, expected: 1 },
    { name: "one-ball-falls-short", runs: [3], target: 5, expected: -1 },
    { name: "same-runs-every-ball", runs: [2, 2, 2, 2, 2], target: 6, expected: 3 },
    { name: "reaches-on-the-last-ball", runs: [1, 1, 1], target: 3, expected: 3 },
    { name: "dot-balls-first", runs: [0, 0, 0, 4], target: 1, expected: 4 },
    { name: "larger-1800-balls", runs: LONG_CHASE, target: 4000, expected: 1500 },
  ])("$name", ({ runs, target, expected }) => {
    expect(ballsToReach(runs, target)).toBe(expected);
  });
});

describe("biggestRise", () => {
  test.each([
    { name: "readme-1", balances: [50000, 42000, 61000, 39000, 55000], expected: 19000 },
    { name: "readme-2-highest-comes-first", balances: [80000, 30000, 45000, 20000], expected: 15000 },
    { name: "readme-3-never-rises", balances: [90000, 70000, 70000, 10000], expected: 0 },
    { name: "readme-4-empty-array", balances: [], expected: 0 },
    { name: "one-day", balances: [500], expected: 0 },
    { name: "two-days", balances: [100, 250], expected: 150 },
    { name: "same-balance-every-day", balances: [700, 700, 700, 700, 700], expected: 0 },
    { name: "lowest-day-is-last", balances: [500, 800, 100], expected: 300 },
    { name: "two-rises-first-is-bigger", balances: [300, 900, 100, 650], expected: 600 },
    { name: "larger-1800-days", balances: FALL_THEN_RISE, expected: 799 },
  ])("$name", ({ balances, expected }) => {
    expect(biggestRise(balances)).toBe(expected);
  });
});
