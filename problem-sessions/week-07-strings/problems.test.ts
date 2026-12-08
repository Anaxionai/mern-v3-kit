// Tests for the week 7 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-07

import { describe, expect, test } from "vitest";

import { isPalindrome, lookAlikeGroups } from "./problems.ts";

// 9,000 characters. Without spaces and capitals it is "abab...ab" then "baba...ba".
const LONG_LABEL = "Ab ".repeat(1500) + "bA ".repeat(1500);

// Every three-letter code with its letters in alphabet order: abc, abd, ... (the first 500).
function threeLetterCodes(limit: number): string[] {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const codes: string[] = [];
  for (let i = 0; i < letters.length; i++) {
    for (let j = i + 1; j < letters.length; j++) {
      for (let k = j + 1; k < letters.length; k++) {
        if (codes.length < limit) codes.push(letters[i] + letters[j] + letters[k]);
      }
    }
  }
  return codes;
}

const reversed = (code: string): string => [...code].reverse().join("");

// 1,000 codes: 500 different three-letter codes, then each one written backwards.
const THREE_LETTER_CODES = threeLetterCodes(500);
const MANY_CODES = [...THREE_LETTER_CODES, ...THREE_LETTER_CODES.map(reversed)];
const MANY_GROUPS = THREE_LETTER_CODES.map((code) => [code, reversed(code)]);

describe("isPalindrome", () => {
  test.each([
    { name: "readme-1-capital-letter", label: "Malayalam", expected: true },
    { name: "readme-2-space", label: "Top spot", expected: true },
    { name: "readme-3-not-a-palindrome", label: "Shortly", expected: false },
    { name: "readme-4-empty-string", label: "", expected: true },
    { name: "one-character", label: "a", expected: true },
    { name: "two-different-letters", label: "Ab", expected: false },
    { name: "digits-and-a-hyphen", label: "12-21", expected: true },
    { name: "same-letter-repeated", label: "Aa-aA", expected: true },
    { name: "no-letters-or-digits", label: "--- !!", expected: true },
    { name: "larger-9000-characters", label: LONG_LABEL, expected: true },
  ])("$name", ({ label, expected }) => {
    expect(isPalindrome(label)).toBe(expected);
  });
});

describe("lookAlikeGroups", () => {
  test.each([
    {
      name: "readme-1",
      codes: ["ab3k", "pq7r", "k3ba", "r7qp", "zz1"],
      expected: [
        ["ab3k", "k3ba"],
        ["pq7r", "r7qp"],
      ],
    },
    { name: "readme-2-capitals", codes: ["Tea9", "eat9", "ate9", "tan"], expected: [["Tea9", "eat9", "ate9"]] },
    { name: "readme-3-counts-differ", codes: ["aab", "abb"], expected: [] },
    { name: "readme-4-empty-array", codes: [], expected: [] },
    { name: "one-code", codes: ["x1y2"], expected: [] },
    { name: "same-code-twice", codes: ["mx9", "mx9", "9xm"], expected: [["mx9", "mx9", "9xm"]] },
    {
      name: "groups-follow-first-code",
      codes: ["b1", "a2", "2a", "1b"],
      expected: [
        ["b1", "1b"],
        ["a2", "2a"],
      ],
    },
    { name: "different-lengths", codes: ["ab", "aba", "ba"], expected: [["ab", "ba"]] },
    { name: "mixed-capitals", codes: ["ABC", "cba", "Bca"], expected: [["ABC", "cba", "Bca"]] },
    { name: "larger-1000-codes", codes: MANY_CODES, expected: MANY_GROUPS },
  ])("$name", ({ codes, expected }) => {
    expect(lookAlikeGroups(codes)).toEqual(expected);
  });
});
