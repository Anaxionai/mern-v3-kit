// Tests for the week 18 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-18

import { describe, expect, test } from "vitest";

import { fewestHops, fewestTrains } from "./problems.ts";

type Graph = Record<string, string[]>;

// The map and the network in README.md.
const PUNE: Graph = {
  Kothrud: ["Deccan", "Warje"],
  Warje: ["Kothrud"],
  Deccan: ["Kothrud", "Shivajinagar", "Swargate"],
  Shivajinagar: ["Deccan", "Aundh", "Koregaon Park"],
  Aundh: ["Shivajinagar", "Baner", "Wakad"],
  Baner: ["Aundh", "Hinjewadi"],
  Hinjewadi: ["Baner", "Wakad"],
  Wakad: ["Hinjewadi", "Aundh"],
  "Koregaon Park": ["Shivajinagar", "Viman Nagar", "Hadapsar"],
  "Viman Nagar": ["Koregaon Park"],
  Hadapsar: ["Koregaon Park", "Swargate"],
  Swargate: ["Deccan", "Hadapsar"],
  Lohegaon: [],
};

const NETWORK: Graph = {
  "91001": ["CSMT", "DR", "TNA", "KYN", "PUNE"],
  "91002": ["PUNE", "DD", "SUR"],
  "91003": ["KYN", "NK", "BSL"],
  "91004": ["BSL", "AK", "NGP"],
  "91005": ["BCT", "ST", "BRC", "ADI"],
};

/** A square of size x size areas. Each area borders the areas above, below, left and right. */
function gridMap(size: number): Graph {
  const areas: Graph = {};
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const borders: string[] = [];
      for (const [r, c] of [
        [row - 1, col],
        [row + 1, col],
        [row, col - 1],
        [row, col + 1],
      ]) {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          borders.push(`R${r}C${c}`);
        }
      }
      areas[`R${row}C${col}`] = borders;
    }
  }
  return areas;
}

/** Turn a number into a 3-letter station code: 0 is AAA, 1 is AAB, 26 is ABA. */
function code(number: number): string {
  let letters = "";
  for (let i = 0; i < 3; i++) {
    letters = String.fromCharCode(65 + (number % 26)) + letters;
    number = Math.floor(number / 26);
  }
  return letters;
}

/**
 * 200 trains in a line. Train k stops at stations 10k to 10k + 10, so each train meets the next.
 *
 * One express train joins station 0 to station 1000. From station 1000, trains 100 to 199 remain.
 */
function chainNetwork(): Graph {
  const trains: Graph = {};
  for (let k = 0; k < 200; k++) {
    const stops: string[] = [];
    for (let i = 0; i <= 10; i++) {
      stops.push(code(10 * k + i));
    }
    trains[String(70000 + k)] = stops;
  }
  trains["12000"] = [code(0), code(1000)];
  return trains;
}

describe("fewestHops", () => {
  test.each([
    { name: "readme-1", neighbours: PUNE, start: "Kothrud", end: "Baner", expected: 4 },
    { name: "readme-2-two-routes", neighbours: PUNE, start: "Deccan", end: "Hadapsar", expected: 2 },
    { name: "readme-3-same-area", neighbours: PUNE, start: "Wakad", end: "Wakad", expected: 0 },
    { name: "readme-4-no-route", neighbours: PUNE, start: "Baner", end: "Lohegaon", expected: -1 },
    { name: "readme-5-empty-map", neighbours: {}, start: "Baner", end: "Aundh", expected: -1 },
    { name: "one-area", neighbours: { Baner: [] }, start: "Baner", end: "Baner", expected: 0 },
    {
      name: "two-areas",
      neighbours: { Aundh: ["Baner"], Baner: ["Aundh"] },
      start: "Aundh",
      end: "Baner",
      expected: 1,
    },
    { name: "other-direction", neighbours: PUNE, start: "Hadapsar", end: "Kothrud", expected: 3 },
    { name: "loop-in-the-map", neighbours: PUNE, start: "Viman Nagar", end: "Hinjewadi", expected: 5 },
    { name: "larger-1600-areas", neighbours: gridMap(40), start: "R0C0", end: "R39C39", expected: 78 },
  ] as { name: string; neighbours: Graph; start: string; end: string; expected: number }[])(
    "$name",
    ({ neighbours, start, end, expected }) => {
      expect(fewestHops(neighbours, start, end)).toBe(expected);
    },
  );
});

describe("fewestTrains", () => {
  test.each([
    { name: "readme-1-one-train", trains: NETWORK, start: "CSMT", end: "PUNE", expected: 1 },
    { name: "readme-2-two-trains", trains: NETWORK, start: "TNA", end: "SUR", expected: 2 },
    { name: "readme-3-three-trains", trains: NETWORK, start: "DR", end: "NGP", expected: 3 },
    { name: "readme-4-no-journey", trains: NETWORK, start: "CSMT", end: "ADI", expected: -1 },
    { name: "readme-5-same-station", trains: NETWORK, start: "PUNE", end: "PUNE", expected: 0 },
    { name: "readme-6-no-trains", trains: {}, start: "PUNE", end: "CSMT", expected: -1 },
    { name: "one-train", trains: { "91010": ["NDLS", "AGC"] }, start: "NDLS", end: "AGC", expected: 1 },
    { name: "other-direction", trains: NETWORK, start: "SUR", end: "CSMT", expected: 2 },
    {
      name: "one-slow-train-beats-two-fast-ones",
      trains: {
        "91020": ["NDLS", "GZB", "ALJN", "TDL", "AGC"],
        "91021": ["NDLS", "TDL"],
        "91022": ["TDL", "AGC"],
      },
      start: "NDLS",
      end: "AGC",
      expected: 1,
    },
    { name: "larger-201-trains", trains: chainNetwork(), start: code(0), end: code(2000), expected: 101 },
  ] as { name: string; trains: Graph; start: string; end: string; expected: number }[])(
    "$name",
    ({ trains, start, end, expected }) => {
      expect(fewestTrains(trains, start, end)).toBe(expected);
    },
  );
});
