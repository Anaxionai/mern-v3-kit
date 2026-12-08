// Tests for the week 19 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-19

import { describe, expect, test } from "vitest";

import { countGroups, runOrder } from "./problems.ts";

type Needs = Record<string, string[]>;

const friendName = (k: number): string => `F${String(k).padStart(3, "0")}`;
const jobName = (k: number): string => `job${String(k).padStart(3, "0")}`;

// 500 friends. Friend k shares a bill with friend k + 7, so the friends split into 7 groups.
const MANY_FRIENDS = Array.from({ length: 500 }, (_, k) => friendName(k));
const SEVEN_GROUPS = Array.from({ length: 493 }, (_, k): [string, string] => [friendName(k), friendName(k + 7)]);
const ONE_LINE = Array.from({ length: 499 }, (_, k): [string, string] => [friendName(k), friendName(k + 1)]);

// The pipeline in README.md.
const PIPELINE: Needs = {
  install: [],
  lint: ["install"],
  "unit-tests": ["install"],
  "build-image": ["lint", "unit-tests"],
  deploy: ["build-image"],
};

// A ReelPipe pipeline with two paths that meet again.
const REELPIPE: Needs = {
  checkout: [],
  install: ["checkout"],
  lint: ["install"],
  typecheck: ["install"],
  "unit-tests": ["install"],
  "build-worker": ["lint", "typecheck", "unit-tests"],
  "build-api": ["lint", "typecheck", "unit-tests"],
  deploy: ["build-worker", "build-api"],
};

/**
 * 500 jobs, listed from job499 down to job000. Job k needs job k - 1 and job k / 3 (rounded down).
 *
 * The chain from job499 down to job000 is 500 jobs long.
 * With `withCycle`, job000 needs job499, which closes a loop.
 */
function longPipeline(withCycle: boolean): Needs {
  const needs: Needs = {};
  for (let k = 499; k >= 1; k--) {
    needs[jobName(k)] = [...new Set([jobName(k - 1), jobName(Math.floor(k / 3))])];
  }
  needs[jobName(0)] = withCycle ? [jobName(499)] : [];
  return needs;
}

function expectKeepsTheRules(needs: Needs, order: string[]): void {
  expect([...order].sort(), "Return each job exactly once.").toEqual(Object.keys(needs).sort());
  const position = new Map(order.map((job, index) => [job, index]));
  for (const [job, needed] of Object.entries(needs)) {
    for (const first of needed) {
      expect(
        (position.get(first) as number) < (position.get(job) as number),
        `"${first}" must come before "${job}".`,
      ).toBe(true);
    }
  }
}

describe("countGroups", () => {
  test.each([
    {
      name: "readme-1",
      friends: ["Asha", "Ravi", "Meera", "John", "Zoya"],
      shared: [
        ["Asha", "Ravi"],
        ["Ravi", "Meera"],
        ["John", "Zoya"],
      ],
      expected: 2,
    },
    { name: "readme-2-no-bills", friends: ["Asha", "Ravi", "Meera"], shared: [], expected: 3 },
    {
      name: "readme-3-one-chain",
      friends: ["Asha", "Ravi", "Meera", "John"],
      shared: [
        ["Asha", "John"],
        ["Meera", "Ravi"],
        ["John", "Meera"],
      ],
      expected: 1,
    },
    { name: "readme-4-no-friends", friends: [], shared: [], expected: 0 },
    { name: "one-friend", friends: ["Kiran"], shared: [], expected: 1 },
    {
      name: "same-pair-three-times",
      friends: ["Asha", "Ravi", "Meera"],
      shared: [
        ["Asha", "Ravi"],
        ["Ravi", "Asha"],
        ["Asha", "Ravi"],
      ],
      expected: 2,
    },
    { name: "larger-one-line-of-500", friends: MANY_FRIENDS, shared: ONE_LINE, expected: 1 },
    { name: "larger-500-friends-7-groups", friends: MANY_FRIENDS, shared: SEVEN_GROUPS, expected: 7 },
  ] as { name: string; friends: string[]; shared: [string, string][]; expected: number }[])(
    "$name",
    ({ friends, shared, expected }) => {
      expect(countGroups(friends, shared)).toBe(expected);
    },
  );
});

describe("runOrder keeps the rules", () => {
  test.each([
    { name: "readme-1", needs: PIPELINE },
    { name: "readme-4-one-job", needs: { lint: [] } },
    { name: "readme-5-no-jobs", needs: {} },
    { name: "jobs-that-wait-for-nothing", needs: { lint: [], docs: [], typecheck: [] } },
    { name: "paths-that-meet-again", needs: REELPIPE },
    { name: "larger-500-jobs", needs: longPipeline(false) },
  ] as { name: string; needs: Needs }[])("$name", ({ needs }) => {
    expectKeepsTheRules(needs, runOrder(needs));
  });
});

describe("runOrder finds a cycle", () => {
  test.each([
    { name: "readme-2-two-jobs-wait-for-each-other", needs: { migrate: ["build"], build: ["migrate"] } },
    { name: "readme-3-job-needs-itself", needs: { deploy: ["deploy"] } },
    {
      name: "loop-of-three-after-good-jobs",
      needs: {
        install: [],
        lint: ["install"],
        build: ["lint", "package"],
        package: ["sign"],
        sign: ["build"],
      },
    },
    { name: "larger-500-jobs-with-a-loop", needs: longPipeline(true) },
  ] as { name: string; needs: Needs }[])("$name", ({ needs }) => {
    expect(() => runOrder(needs)).toThrow(/^cycle/);
  });
});
