// Tests for the week 8 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-08

import { describe, expect, test } from "vitest";

import { bestPairTotal, departureOrder, type Train } from "./problems.ts";

const train = (number: string, departs: string, fare: number): Train => ({ number, departs, fare });

// 1,440 trains, one for each minute of the day, given latest first.
const pad = (n: number): string => String(n).padStart(2, "0");
const ALL_DAY: Train[] = Array.from({ length: 1440 }, (_, minute) =>
  train(`${10000 + minute}`, `${pad(Math.floor(minute / 60))}:${pad(minute % 60)}`, 50000),
);
const ALL_DAY_LATEST_FIRST = ALL_DAY.toReversed();
const ALL_DAY_NUMBERS = ALL_DAY.map((t) => t.number);

// 2,000 prices: 100, 200, 300 and so on up to 200000 paise.
// Every total is a multiple of 100, so the best total under 250050 is 250000.
const MANY_PRICES: number[] = Array.from({ length: 2000 }, (_, i) => 100 * (i + 1));

describe("departureOrder", () => {
  test.each([
    {
      name: "readme-1-same-time-cheaper-first",
      trains: [train("12951", "16:35", 345000), train("12009", "06:20", 128500), train("22209", "16:35", 298000)],
      expected: ["12009", "22209", "12951"],
    },
    {
      name: "readme-2-same-time-and-fare",
      trains: [train("11007", "05:10", 41000), train("11009", "05:10", 41000)],
      expected: ["11007", "11009"],
    },
    {
      name: "readme-3-midnight",
      trains: [train("12127", "23:55", 52000), train("12125", "00:05", 52000)],
      expected: ["12125", "12127"],
    },
    { name: "readme-4-empty-array", trains: [], expected: [] },
    { name: "one-train", trains: [train("12301", "16:50", 420000)], expected: ["12301"] },
    {
      name: "same-time-three-fares",
      trains: [train("12801", "09:00", 90000), train("12802", "09:00", 70000), train("12803", "09:00", 80000)],
      expected: ["12802", "12803", "12801"],
    },
    {
      name: "three-equal-trains-keep-given-order",
      trains: [train("16001", "07:45", 50000), train("16003", "07:45", 50000), train("16002", "07:45", 50000)],
      expected: ["16001", "16003", "16002"],
    },
    {
      name: "time-matters-more-than-fare",
      trains: [train("19001", "08:00", 10000), train("19002", "07:59", 99000)],
      expected: ["19002", "19001"],
    },
    { name: "larger-1440-trains", trains: ALL_DAY_LATEST_FIRST, expected: ALL_DAY_NUMBERS },
  ])("$name", ({ trains, expected }) => {
    expect(departureOrder(trains)).toEqual(expected);
  });

  test("keeps-the-array", () => {
    const trains = [train("12952", "17:00", 300000), train("12010", "06:00", 120000)];
    departureOrder(trains);
    expect(trains).toEqual([train("12952", "17:00", 300000), train("12010", "06:00", 120000)]);
  });
});

describe("bestPairTotal", () => {
  test.each([
    { name: "readme-1", prices: [49900, 129900, 89900, 25000], budget: 150000, expected: 139800 },
    { name: "readme-2-same-price-twice", prices: [60000, 40000, 60000], budget: 120000, expected: 120000 },
    { name: "readme-3-every-pair-too-dear", prices: [90000, 80000], budget: 150000, expected: -1 },
    { name: "readme-4-empty-array", prices: [], budget: 100000, expected: -1 },
    { name: "one-gift", prices: [5000], budget: 100000, expected: -1 },
    { name: "exactly-the-budget", prices: [30000, 70000, 10000], budget: 100000, expected: 100000 },
    { name: "all-prices-equal", prices: [25000, 25000, 25000, 25000], budget: 60000, expected: 50000 },
    { name: "no-gift-counts-twice", prices: [40000, 90000], budget: 80000, expected: -1 },
    { name: "larger-2000-prices", prices: MANY_PRICES, budget: 250050, expected: 250000 },
  ])("$name", ({ prices, budget, expected }) => {
    expect(bestPairTotal(prices, budget)).toBe(expected);
  });

  test("keeps-the-array", () => {
    const prices = [30000, 10000, 20000];
    bestPairTotal(prices, 45000);
    expect(prices).toEqual([30000, 10000, 20000]);
  });
});
