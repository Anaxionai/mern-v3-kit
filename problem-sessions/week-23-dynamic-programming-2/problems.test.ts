// Tests for the week 23 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-23

import { describe, expect, test } from "vitest";

import { countRoutes, editDistance } from "./problems.ts";

// 12 x 12 junctions with 10 closed.
const HINJEWADI_12 = [
  "............",
  "...#........",
  "........#...",
  ".....#......",
  "............",
  "..#.......#.",
  "............",
  "......#.....",
  "...........#",
  ".#..........",
  "....#.......",
  "............",
];

// 100 x 100 open junctions: 198 moves, 99 of them down, so 198! / (99! x 99!) routes.
const OPEN_100 = Array.from({ length: 100 }, () => ".".repeat(100));

// 180 letters each. Every "r" in TYPED_LONG is an "x" in NAME_LONG: 30 changes.
// "x" never appears in TYPED_LONG, so each of the 30 needs at least one edit.
const TYPED_LONG = "nagpur".repeat(30);
const NAME_LONG = "nagpux".repeat(30);

describe("countRoutes", () => {
  test.each([
    { name: "readme-1-all-open", grid: ["...", "...", "..."], expected: 6n },
    { name: "readme-2-closed-middle", grid: ["...", ".#.", "..."], expected: 2n },
    { name: "readme-3", grid: ["..#.", "....", "#...", "...."], expected: 12n },
    { name: "readme-4-start-closed", grid: ["#..", "...", "..."], expected: 0n },
    { name: "readme-5-empty-grid", grid: [], expected: 0n },
    { name: "one-junction", grid: ["."], expected: 1n },
    { name: "end-closed", grid: ["...", "...", "..#"], expected: 0n },
    { name: "one-row-with-a-closed-junction", grid: ["..#..."], expected: 0n },
    { name: "wall-across-the-grid", grid: ["..#", ".#.", "#.."], expected: 0n },
    { name: "larger-12-by-12", grid: HINJEWADI_12, expected: 180_465n },
    // Added in the TypeScript port: a `number` cannot hold this count exactly.
    {
      name: "larger-100-by-100-needs-bigint",
      grid: OPEN_100,
      expected: 22_750_883_079_422_934_966_181_954_039_568_885_395_604_168_260_154_104_734_000n,
    },
  ] as { name: string; grid: string[]; expected: bigint }[])("$name", ({ grid, expected }) => {
    expect(countRoutes(grid)).toBe(expected);
  });
});

describe("editDistance", () => {
  test.each([
    { name: "readme-1-add", typed: "bhopl", target: "bhopal", expected: 1 },
    { name: "readme-2-remove", typed: "nagpure", target: "nagpur", expected: 1 },
    { name: "readme-3-change-two", typed: "kanpur", target: "jaipur", expected: 2 },
    { name: "readme-4-change-and-remove", typed: "madgaon", target: "margao", expected: 2 },
    { name: "readme-5-same-name", typed: "pune", target: "pune", expected: 0 },
    { name: "readme-6-nothing-typed", typed: "", target: "agra", expected: 4 },
    { name: "empty-name", typed: "vasco", target: "", expected: 5 },
    { name: "one-letter-each", typed: "a", target: "b", expected: 1 },
    {
      name: "with-spaces",
      typed: "chhatrapati shivaji maharaj terminus",
      target: "chatrapati shivaji terminus",
      expected: 9,
    },
    { name: "larger-180-letters", typed: TYPED_LONG, target: NAME_LONG, expected: 30 },
  ])("$name", ({ typed, target, expected }) => {
    expect(editDistance(typed, target)).toBe(expected);
  });
});
