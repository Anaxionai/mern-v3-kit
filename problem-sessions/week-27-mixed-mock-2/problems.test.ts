// Tests for the week 27 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-27

import { describe, expect, test } from "vitest";

import { clusterSizes, daysUntilCheaper } from "./problems.ts";

// 2,001 days. The fare rises from 1000 to 2999 rupees, then drops to 500 on the last day.
const RISE_THEN_DROP = [...Array.from({ length: 2000 }, (_, k) => 1000 + k), 500];

// 2,000 days at the same fare. No day is cheaper than another.
const SAME_FARE = Array<number>(2000).fill(1800);

// 20 x 20 blocks, all with orders.
const ALL_ORDERS = Array<string>(20).fill("H".repeat(20));

/**
 * 20 x 20 blocks with three kinds of cluster. Column 10 is always empty.
 *
 * Columns 0 to 9: full even rows, joined at alternate ends, make one snake of 100 + 9 = 109 blocks.
 * Columns 11 to 18, rows 0 to 7: a square of 64 blocks.
 * Columns 11 to 19, rows 9 to 19: a chessboard pattern of 50 single blocks that touch only at corners.
 */
function threeKindsOfCluster(): string[] {
  const rows: string[] = [];
  for (let r = 0; r < 20; r++) {
    let left = Array<string>(10).fill(".");
    if (r % 2 === 0 && r <= 18) {
      left = Array<string>(10).fill("H");
    } else if (r % 2 === 1 && r <= 17) {
      left[Math.floor(r / 2) % 2 === 0 ? 9 : 0] = "H";
    }
    let right = Array<string>(9).fill(".");
    if (r <= 7) {
      right = [...Array<string>(8).fill("H"), "."];
    } else if (r >= 9) {
      right = Array.from({ length: 9 }, (_, i) => ((r + 11 + i) % 2 === 0 ? "H" : "."));
    }
    rows.push(left.join("") + "." + right.join(""));
  }
  return rows;
}

describe("daysUntilCheaper", () => {
  test.each([
    { name: "readme-1", fares: [2400, 2100, 2300, 1900, 2000], expected: [1, 2, 1, 0, 0] },
    { name: "readme-2-equal-is-not-cheaper", fares: [1500, 1500, 1400], expected: [2, 1, 0] },
    { name: "readme-3-never-cheaper", fares: [1000, 1200, 1300], expected: [0, 0, 0] },
    { name: "readme-4-no-days", fares: [], expected: [] },
    { name: "one-day", fares: [999], expected: [0] },
    { name: "falling-every-day", fares: [2500, 2400, 2300, 2200, 2100], expected: [1, 1, 1, 1, 0] },
    {
      name: "waits-of-different-lengths",
      fares: [3100, 2800, 3500, 3600, 2700, 2900],
      expected: [1, 3, 2, 1, 0, 0],
    },
    {
      name: "larger-2001-days",
      fares: RISE_THEN_DROP,
      expected: [...Array.from({ length: 2000 }, (_, day) => 2000 - day), 0],
    },
    { name: "larger-2000-equal-days", fares: SAME_FARE, expected: Array<number>(2000).fill(0) },
  ] as { name: string; fares: number[]; expected: number[] }[])("$name", ({ fares, expected }) => {
    const before = [...fares];
    expect(daysUntilCheaper(fares)).toEqual(expected);
    expect(fares, "Do not change the array `fares`.").toEqual(before);
  });
});

describe("clusterSizes", () => {
  test.each([
    { name: "readme-1", grid: ["HH..", "H..H", "..HH"], expected: [3, 3] },
    { name: "readme-2-corners-do-not-join", grid: ["H.H", ".H.", "H.H"], expected: [1, 1, 1, 1, 1] },
    { name: "readme-3-no-orders", grid: ["...", "..."], expected: [] },
    { name: "readme-4-empty-grid", grid: [], expected: [] },
    { name: "one-block", grid: ["H"], expected: [1] },
    { name: "one-row", grid: ["HH.HHH"], expected: [3, 2] },
    {
      name: "ring-around-one-block",
      grid: ["HHHHH", "H...H", "H.H.H", "H...H", "HHHHH"],
      expected: [16, 1],
    },
    { name: "larger-all-400-blocks", grid: ALL_ORDERS, expected: [400] },
    {
      name: "larger-20-by-20-three-kinds",
      grid: threeKindsOfCluster(),
      expected: [109, 64, ...Array<number>(50).fill(1)],
    },
  ] as { name: string; grid: string[]; expected: number[] }[])("$name", ({ grid, expected }) => {
    expect(clusterSizes(grid)).toEqual(expected);
  });
});
