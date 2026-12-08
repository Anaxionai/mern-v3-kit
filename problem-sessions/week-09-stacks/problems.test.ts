// Tests for the week 9 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-09

import { describe, expect, test } from "vitest";

import { bracketsMatch, oversUntilBigger } from "./problems.ts";

// 9,000 characters: 4,500 brackets open, then all of them close in the right order.
const DEEP_RULE = "([{".repeat(1500) + "}])".repeat(1500);

// 2,000 overs: 1,999 overs of 5 runs, then one over of 6 runs.
const FLAT_THEN_BIGGER: number[] = [...Array<number>(1999).fill(5), 6];
const FLAT_THEN_BIGGER_ANSWER: number[] = [...Array.from({ length: 1999 }, (_, position) => 1999 - position), 0];

describe("bracketsMatch", () => {
  test.each([
    { name: "readme-1", rule: "(food or [travel and {rail}])", expected: true },
    { name: "readme-2-wrong-order", rule: "(food or [travel)]", expected: false },
    { name: "readme-3-never-closes", rule: "((dinner)", expected: false },
    { name: "readme-4-empty-string", rule: "", expected: true },
    { name: "one-opening-bracket", rule: "(", expected: false },
    { name: "one-closing-bracket", rule: "]", expected: false },
    { name: "same-kinds-nested", rule: "{{[[(())]]}}", expected: true },
    { name: "closes-before-it-opens", rule: ")(", expected: false },
    { name: "no-brackets", rule: "no brackets here", expected: true },
    { name: "larger-9000-characters", rule: DEEP_RULE, expected: true },
  ])("$name", ({ rule, expected }) => {
    expect(bracketsMatch(rule)).toBe(expected);
  });
});

describe("oversUntilBigger", () => {
  test.each([
    { name: "readme-1", runs: [6, 4, 9, 3, 2, 12], expected: [2, 1, 3, 2, 1, 0] },
    { name: "readme-2-equal-is-not-bigger", runs: [8, 8, 10], expected: [2, 1, 0] },
    { name: "readme-3-never-bigger", runs: [15, 11, 7], expected: [0, 0, 0] },
    { name: "readme-4-empty-array", runs: [], expected: [] },
    { name: "one-over", runs: [7], expected: [0] },
    { name: "all-overs-equal", runs: [5, 5, 5, 5], expected: [0, 0, 0, 0] },
    { name: "every-over-bigger", runs: [1, 2, 3, 4], expected: [1, 1, 1, 0] },
    { name: "valley", runs: [10, 2, 3, 1, 11], expected: [4, 1, 2, 1, 0] },
    { name: "repeated-small-overs", runs: [9, 1, 1, 1, 10], expected: [4, 3, 2, 1, 0] },
    { name: "larger-2000-overs", runs: FLAT_THEN_BIGGER, expected: FLAT_THEN_BIGGER_ANSWER },
  ])("$name", ({ runs, expected }) => {
    expect(oversUntilBigger(runs)).toEqual(expected);
  });
});
