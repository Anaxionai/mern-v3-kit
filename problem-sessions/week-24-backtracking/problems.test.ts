// Tests for the week 24 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-24

import { describe, expect, test } from "vitest";

import { addonSets, countSeatings } from "./problems.ts";

// 16 add-ons priced 10, 20, 30 ... 160 rupees. Together they cost 1360.
const SIXTEEN_PRICES = Array.from({ length: 16 }, (_, k) => 10 * (k + 1));

const EIGHT_STUDENTS = ["Aarav", "Bhavna", "Chetan", "Deepa", "Farhan", "Gauri", "Harsh", "Ishita"];
const SIX_PAIRS: [string, string][] = [
  ["Aarav", "Bhavna"],
  ["Chetan", "Deepa"],
  ["Farhan", "Gauri"],
  ["Harsh", "Ishita"],
  ["Aarav", "Chetan"],
  ["Deepa", "Farhan"],
];

/**
 * Sort the prices inside each set, then sort the sets, so that the order does not matter.
 *
 * Sets are compared item by item, and a shorter set that matches the start of a longer one comes first.
 */
function sortedSets(sets: number[][]): number[][] {
  return sets
    .map((prices) => prices.toSorted((a, b) => a - b))
    .sort((a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] !== b[i]) return a[i] - b[i];
      }
      return a.length - b.length;
    });
}

describe("addonSets", () => {
  test.each([
    { name: "readme-1", prices: [20, 30, 50, 70], voucher: 100, expected: [[20, 30, 50], [30, 70]] },
    { name: "readme-2-one-set", prices: [40, 60, 25], voucher: 100, expected: [[40, 60]] },
    { name: "readme-3-two-sets", prices: [10, 20, 30, 40], voucher: 50, expected: [[10, 40], [20, 30]] },
    { name: "readme-4-no-add-on-twice", prices: [15, 25], voucher: 30, expected: [] },
    { name: "readme-5-no-add-ons", prices: [], voucher: 50, expected: [] },
    { name: "one-add-on-matches", prices: [35], voucher: 35, expected: [[35]] },
    { name: "one-add-on-does-not-match", prices: [35], voucher: 40, expected: [] },
    {
      name: "unsorted-prices",
      prices: [120, 80, 45, 55, 100],
      voucher: 200,
      expected: [[45, 55, 100], [80, 120]],
    },
    { name: "larger-every-add-on", prices: SIXTEEN_PRICES, voucher: 1360, expected: [SIXTEEN_PRICES] },
  ] as { name: string; prices: number[]; voucher: number; expected: number[][] }[])(
    "$name",
    ({ prices, voucher, expected }) => {
      const before = [...prices];
      expect(sortedSets(addonSets(prices, voucher))).toEqual(expected);
      expect(prices, "Do not change the array `prices`.").toEqual(before);
    },
  );

  test("larger-1314-sets", () => {
    // 1,314 of the 65,536 possible sets of the 16 add-ons cost exactly 680.
    const result = sortedSets(addonSets(SIXTEEN_PRICES, 680));
    const allowed = new Set(SIXTEEN_PRICES);
    for (const chosen of result) {
      expect(chosen.reduce((sum, price) => sum + price, 0), `${chosen} does not add up to 680.`).toBe(680);
      expect(new Set(chosen).size, `${chosen} uses an add-on twice.`).toBe(chosen.length);
      expect(
        chosen.every((price) => allowed.has(price)),
        `${chosen} uses a price that is not in the array.`,
      ).toBe(true);
    }
    expect(new Set(result.map((chosen) => chosen.join(","))).size, "A set appears twice.").toBe(result.length);
    expect(result.length).toBe(1314);
  });
});

describe("countSeatings", () => {
  test.each([
    { name: "readme-1", students: ["Asha", "Ravi", "Meera"], apart: [["Asha", "Ravi"]], expected: 2 },
    { name: "readme-2-no-pairs", students: ["Asha", "Ravi", "Meera"], apart: [], expected: 6 },
    {
      name: "readme-3-no-seating-works",
      students: ["Asha", "Ravi", "Meera"],
      apart: [
        ["Asha", "Ravi"],
        ["Ravi", "Meera"],
      ],
      expected: 0,
    },
    { name: "readme-4", students: ["Kabir", "Diya", "Arjun", "Isha"], apart: [["Kabir", "Diya"]], expected: 12 },
    { name: "readme-5-nobody", students: [], apart: [], expected: 1 },
    { name: "one-student", students: ["Zoya"], apart: [], expected: 1 },
    { name: "two-students-kept-apart", students: ["Kabir", "Diya"], apart: [["Diya", "Kabir"]], expected: 0 },
    {
      name: "two-pairs",
      students: ["Kabir", "Diya", "Arjun", "Isha"],
      apart: [
        ["Kabir", "Diya"],
        ["Arjun", "Isha"],
      ],
      expected: 8,
    },
    { name: "larger-8-students-no-pairs", students: EIGHT_STUDENTS, apart: [], expected: 40_320 },
    { name: "larger-8-students-6-pairs", students: EIGHT_STUDENTS, apart: SIX_PAIRS, expected: 7_052 },
  ] as { name: string; students: string[]; apart: [string, string][]; expected: number }[])(
    "$name",
    ({ students, apart, expected }) => {
      expect(countSeatings(students, apart)).toBe(expected);
    },
  );
});
