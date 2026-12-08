// Tests for the week 12 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-12

import { describe, expect, test } from "vitest";

import { flatten, voucherChoices, type Folder } from "./problems.ts";

// One amount inside 50 levels of folders.
let deep: Folder = [42];
for (let level = 0; level < 49; level++) {
  deep = [deep];
}
const DEEP_FOLDER = deep;

// 1,000 small folders in one big folder: [[0, [1]], [2, [3]], ...] holds 0 to 1999.
const WIDE_FOLDER: Folder = Array.from({ length: 1000 }, (_, i) => [2 * i, [2 * i + 1]]);
const ZERO_TO_1999: number[] = Array.from({ length: 2000 }, (_, k) => k);

// 16 vouchers: 1, 2, 4 and so on up to 32768. Only one choice makes 21845.
const POWERS_OF_TWO: number[] = Array.from({ length: 16 }, (_, k) => 2 ** k);

// 12 vouchers of 100. Any 3 of them make 300: there are 220 ways to pick 3 of 12.
const TWELVE_EQUAL: number[] = Array<number>(12).fill(100);
const TWO_HUNDRED_TWENTY_CHOICES: number[][] = Array.from({ length: 220 }, () => [100, 100, 100]);

// Sorts choices the way Python sorts lists: item by item, and a shorter
// choice that matches the start of a longer one comes first.
function sortChoices(choices: number[][]): number[][] {
  return choices.toSorted((a, b) => {
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i] !== b[i]) return a[i] - b[i];
    }
    return a.length - b.length;
  });
}

describe("flatten", () => {
  test.each([
    { name: "readme-1", folder: [12000, [4500, 8000], 30000], expected: [12000, 4500, 8000, 30000] },
    { name: "readme-2-three-levels", folder: [[1000, [2000, [3000]]], 4000], expected: [1000, 2000, 3000, 4000] },
    { name: "readme-3-empty-folders", folder: [[], [[]], 500], expected: [500] },
    { name: "readme-4-empty-folder", folder: [], expected: [] },
    { name: "one-amount", folder: [700], expected: [700] },
    { name: "same-amount-repeated", folder: [5, [5, [5]], 5], expected: [5, 5, 5, 5] },
    { name: "only-folders", folder: [[[[]]]], expected: [] },
    { name: "50-levels-deep", folder: DEEP_FOLDER, expected: [42] },
    { name: "larger-2000-amounts", folder: WIDE_FOLDER, expected: ZERO_TO_1999 },
  ] as { name: string; folder: Folder; expected: number[] }[])("$name", ({ folder, expected }) => {
    expect(flatten(folder)).toEqual(expected);
  });

  test("keeps-the-folders", () => {
    const folder: Folder = [1, [2, [3]]];
    flatten(folder);
    expect(folder).toEqual([1, [2, [3]]]);
  });
});

describe("voucherChoices", () => {
  test.each([
    {
      name: "readme-1",
      vouchers: [500, 1000, 1500, 2000],
      bill: 2500,
      expected: [
        [500, 2000],
        [1000, 1500],
      ],
    },
    { name: "readme-2-same-value-twice", vouchers: [1000, 1000, 2000], bill: 2000, expected: [[1000, 1000], [2000]] },
    { name: "readme-3-no-choice", vouchers: [700, 900], bill: 1000, expected: [] },
    { name: "readme-4-empty-array", vouchers: [], bill: 500, expected: [] },
    { name: "one-voucher-fits", vouchers: [2500], bill: 2500, expected: [[2500]] },
    { name: "one-voucher-does-not-fit", vouchers: [2500], bill: 1000, expected: [] },
    { name: "equal-vouchers-are-different", vouchers: [1000, 1000, 3000], bill: 1000, expected: [[1000], [1000]] },
    {
      name: "two-choices-of-two",
      vouchers: [100, 200, 300, 400],
      bill: 500,
      expected: [
        [100, 400],
        [200, 300],
      ],
    },
    {
      name: "larger-16-vouchers",
      vouchers: POWERS_OF_TWO,
      bill: 21845,
      expected: [[1, 4, 16, 64, 256, 1024, 4096, 16384]],
    },
    { name: "larger-220-choices", vouchers: TWELVE_EQUAL, bill: 300, expected: TWO_HUNDRED_TWENTY_CHOICES },
  ] as { name: string; vouchers: number[]; bill: number; expected: number[][] }[])(
    "$name",
    ({ vouchers, bill, expected }) => {
      expect(sortChoices(voucherChoices(vouchers, bill))).toEqual(sortChoices(expected));
    },
  );
});
