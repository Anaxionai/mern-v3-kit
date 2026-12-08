// Tests for the week 6 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-06

import { describe, expect, test } from "vitest";

import { firstRepeat, matchingPair } from "./problems.ts";

// 2,001 requests: 2,000 different PNRs, then the 1,000th PNR arrives again.
const MANY_PNRS: string[] = [
  ...Array.from({ length: 2000 }, (_, n) => `RS${String(n).padStart(8, "0")}`),
  "RS00000999",
];

// 2,000 spends: 10, 20, 30 and so on up to 20000 paise.
// Only 19990 + 20000 makes 39990, and they are the last two spends.
const MANY_SPENDS: number[] = Array.from({ length: 2000 }, (_, i) => 10 * (i + 1));

describe("firstRepeat", () => {
  test.each([
    { name: "readme-1", pnrs: ["RS4K7Q2M9A", "RS8B1N5T3C", "RS4K7Q2M9A"], expected: "RS4K7Q2M9A" },
    {
      name: "readme-2-earliest-repeat-wins",
      pnrs: ["RS4K7Q2M9A", "RS8B1N5T3C", "RS8B1N5T3C", "RS4K7Q2M9A"],
      expected: "RS8B1N5T3C",
    },
    { name: "readme-3-no-repeat", pnrs: ["RS4K7Q2M9A", "RS8B1N5T3C", "RS2D6W0Y8E"], expected: "" },
    { name: "readme-4-empty-array", pnrs: [], expected: "" },
    { name: "one-request", pnrs: ["RS4K7Q2M9A"], expected: "" },
    { name: "two-same-requests", pnrs: ["RS9F3H7J1G", "RS9F3H7J1G"], expected: "RS9F3H7J1G" },
    {
      name: "three-copies",
      pnrs: ["RS9F3H7J1G", "RS2D6W0Y8E", "RS9F3H7J1G", "RS9F3H7J1G"],
      expected: "RS9F3H7J1G",
    },
    {
      name: "inner-repeat-comes-first",
      pnrs: ["RS1A1A1A1A", "RS2B2B2B2B", "RS3C3C3C3C", "RS2B2B2B2B", "RS1A1A1A1A"],
      expected: "RS2B2B2B2B",
    },
    { name: "larger-2001-requests", pnrs: MANY_PNRS, expected: "RS00000999" },
  ])("$name", ({ pnrs, expected }) => {
    expect(firstRepeat(pnrs)).toBe(expected);
  });
});

describe("matchingPair", () => {
  test.each([
    { name: "readme-1", spends: [45000, 120000, 65000, 30000], payment: 95000, expected: [2, 3] },
    { name: "readme-2-same-amount-twice", spends: [20000, 50000, 20000], payment: 40000, expected: [0, 2] },
    { name: "readme-3-no-spend-counts-twice", spends: [50000, 10000], payment: 100000, expected: [-1, -1] },
    { name: "readme-4-empty-array", spends: [], payment: 50000, expected: [-1, -1] },
    { name: "one-spend", spends: [50000], payment: 50000, expected: [-1, -1] },
    { name: "two-spends", spends: [30000, 70000], payment: 100000, expected: [0, 1] },
    { name: "no-pair", spends: [15000, 25000, 35000], payment: 100000, expected: [-1, -1] },
    {
      name: "repeated-amounts-not-in-answer",
      spends: [9000, 9000, 9000, 4000, 7500],
      payment: 11500,
      expected: [3, 4],
    },
    {
      name: "pair-at-both-ends",
      spends: [1000, 2000, 4000, 8000, 16000, 32000],
      payment: 33000,
      expected: [0, 5],
    },
    { name: "larger-2000-spends", spends: MANY_SPENDS, payment: 39990, expected: [1998, 1999] },
  ])("$name", ({ spends, payment, expected }) => {
    expect(matchingPair(spends, payment)).toEqual(expected);
  });
});
