// Tests for the week 11 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-11

import { describe, expect, test } from "vitest";

import { firstTrainAtOrAfter, smallestBusiestLoad } from "./problems.ts";

// 2,880 departures: two trains leave in every minute of the day.
// The first train at minute 1000 is at position 2000.
const TWO_PER_MINUTE: number[] = Array.from({ length: 2880 }, (_, position) => Math.floor(position / 2));

// 2,000 coaches of 72 passengers and 1,000 TTEs: two coaches each.
const LONG_TRAIN: number[] = Array<number>(2000).fill(72);

describe("firstTrainAtOrAfter", () => {
  test.each([
    { name: "readme-1", departures: [300, 420, 545, 900, 1310], arrival: 500, expected: 2 },
    { name: "readme-2-first-of-equal-times", departures: [300, 420, 420, 900], arrival: 420, expected: 1 },
    { name: "readme-3-every-train-has-left", departures: [300, 420, 545], arrival: 1000, expected: -1 },
    { name: "readme-4-empty-array", departures: [], arrival: 600, expected: -1 },
    { name: "one-train-already-left", departures: [600], arrival: 700, expected: -1 },
    { name: "one-train-leaves-on-arrival", departures: [600], arrival: 600, expected: 0 },
    { name: "arrives-before-every-train", departures: [300, 420], arrival: 0, expected: 0 },
    { name: "all-trains-at-the-same-minute", departures: [500, 500, 500, 500], arrival: 500, expected: 0 },
    { name: "equal-times-after-arrival", departures: [100, 500, 500, 500], arrival: 200, expected: 1 },
    { name: "larger-2880-trains", departures: TWO_PER_MINUTE, arrival: 1000, expected: 2000 },
  ])("$name", ({ departures, arrival, expected }) => {
    expect(firstTrainAtOrAfter(departures, arrival)).toBe(expected);
  });
});

describe("smallestBusiestLoad", () => {
  test.each([
    { name: "readme-1", passengers: [72, 80, 64, 90, 18, 40], checkers: 3, expected: 148 },
    { name: "readme-2-even-split", passengers: [50, 50, 50, 50], checkers: 2, expected: 100 },
    { name: "readme-3-biggest-coach-alone", passengers: [30, 120, 45], checkers: 5, expected: 120 },
    { name: "readme-4-empty-array", passengers: [], checkers: 3, expected: 0 },
    { name: "one-coach", passengers: [64], checkers: 1, expected: 64 },
    { name: "one-tte-checks-everything", passengers: [10, 20, 30], checkers: 1, expected: 60 },
    { name: "more-ttes-than-coaches", passengers: [10, 20], checkers: 7, expected: 20 },
    { name: "equal-coaches", passengers: [40, 40, 40, 40, 40, 40], checkers: 4, expected: 80 },
    { name: "empty-coaches", passengers: [0, 0, 0], checkers: 2, expected: 0 },
    { name: "larger-2000-coaches", passengers: LONG_TRAIN, checkers: 1000, expected: 144 },
  ])("$name", ({ passengers, checkers, expected }) => {
    expect(smallestBusiestLoad(passengers, checkers)).toBe(expected);
  });
});
