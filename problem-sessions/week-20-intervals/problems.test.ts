// Tests for the week 20 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-20

import { describe, expect, test } from "vitest";

import { canDoAll, heldPeriods } from "./problems.ts";

type Pair = [number, number];

// 1,440 one-minute windows, one for every minute of the day, listed from the last minute to the first.
const EVERY_MINUTE: Pair[] = Array.from({ length: 1440 }, (_, i): Pair => [1439 - i, 1440 - i]);

// The same 1,440 windows, plus one 2-minute window that overlaps two of them.
const EVERY_MINUTE_PLUS_ONE: Pair[] = [...EVERY_MINUTE, [700, 702]];

// 3,000 holds in 12 blocks. Block b covers minutes 120b to 120b + 58, and the blocks are mixed together.
const TWELVE_BLOCKS: Pair[] = [];
for (let j = 0; j < 250; j++) {
  for (let b = 0; b < 12; b++) {
    TWELVE_BLOCKS.push([120 * b + (j % 50), 120 * b + (j % 50) + 9]);
  }
}
const TWELVE_PERIODS: Pair[] = Array.from({ length: 12 }, (_, b): Pair => [120 * b, 120 * b + 58]);

describe("canDoAll", () => {
  test.each([
    { name: "readme-1-touching-is-fine", windows: [[720, 750], [780, 810], [750, 770]], expected: true },
    { name: "readme-2-overlap", windows: [[1140, 1170], [1080, 1150]], expected: false },
    { name: "readme-3-one-inside-another", windows: [[600, 660], [610, 620]], expected: false },
    { name: "readme-4-empty-array", windows: [], expected: true },
    { name: "one-window", windows: [[480, 510]], expected: true },
    { name: "same-window-twice", windows: [[480, 510], [480, 510]], expected: false },
    { name: "touching-chain-out-of-order", windows: [[800, 830], [740, 770], [770, 800]], expected: true },
    { name: "overlap-far-apart-in-the-array", windows: [[900, 960], [600, 660], [950, 1000]], expected: false },
    { name: "larger-1440-windows", windows: EVERY_MINUTE, expected: true },
    { name: "larger-1441-windows-one-overlap", windows: EVERY_MINUTE_PLUS_ONE, expected: false },
  ] as { name: string; windows: Pair[]; expected: boolean }[])("$name", ({ windows, expected }) => {
    const before = structuredClone(windows);
    expect(canDoAll(windows)).toBe(expected);
    expect(windows, "Do not change the array `windows`.").toEqual(before);
  });
});

describe("heldPeriods", () => {
  test.each([
    { name: "readme-1", holds: [[600, 610], [605, 615], [630, 640]], expected: [[600, 615], [630, 640]] },
    {
      name: "readme-2-out-of-order",
      holds: [[700, 710], [600, 620], [610, 650]],
      expected: [[600, 650], [700, 710]],
    },
    { name: "readme-3-touching-holds-join", holds: [[600, 610], [610, 620]], expected: [[600, 620]] },
    { name: "readme-4-one-inside-another", holds: [[500, 600], [520, 530]], expected: [[500, 600]] },
    { name: "readme-5-empty-array", holds: [], expected: [] },
    { name: "one-hold", holds: [[600, 610]], expected: [[600, 610]] },
    { name: "one-long-hold-covers-all", holds: [[610, 620], [600, 700], [650, 660]], expected: [[600, 700]] },
    {
      name: "short-hold-inside-then-overlap",
      holds: [[600, 650], [610, 620], [640, 700]],
      expected: [[600, 700]],
    },
    { name: "first-and-last-minute", holds: [[0, 1], [1439, 1440]], expected: [[0, 1], [1439, 1440]] },
    { name: "larger-3000-holds", holds: TWELVE_BLOCKS, expected: TWELVE_PERIODS },
  ] as { name: string; holds: Pair[]; expected: Pair[] }[])("$name", ({ holds, expected }) => {
    const before = structuredClone(holds);
    expect(heldPeriods(holds)).toEqual(expected);
    expect(holds, "Do not change the array `holds`.").toEqual(before);
  });
});
