// Tests for the week 16 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-16

import { describe, expect, test } from "vitest";

import { longestChain, tourForBudget, TreeNode } from "./problems.ts";

const node = (value: number, left: TreeNode | null = null, right: TreeNode | null = null): TreeNode =>
  new TreeNode(value, left, right);

/** Build a chain of `length` nodes. Each node has one right child. */
function chain(length: number): TreeNode | null {
  let root: TreeNode | null = null;
  for (let value = length; value >= 1; value--) {
    root = node(value, null, root);
  }
  return root;
}

/** Build a tree with every level full. Left children hold `leftValue`, right children `rightValue`. */
function fullTree(levels: number, value: number, leftValue: number, rightValue: number): TreeNode | null {
  if (levels === 0) {
    return null;
  }
  return node(
    value,
    fullTree(levels - 1, leftValue, leftValue, rightValue),
    fullTree(levels - 1, rightValue, leftValue, rightValue),
  );
}

/** A full tree of 9 levels (511 nodes). A chain of 40 more nodes hangs from its leftmost leaf. */
function fullTreeWithTail(): TreeNode | null {
  const root = fullTree(9, 1, 2, 3) as TreeNode;
  let here = root;
  while (here.left !== null) {
    here = here.left;
  }
  here.left = chain(40);
  return root;
}

// The two trees drawn in README.md.
const INVITES_1 = node(1, node(2, node(4)), node(3));
const INVITES_2 = node(10, null, node(20, null, node(30, null, node(40))));

const TOUR_1 = node(900, node(1200, node(800), node(1500)), node(700, null, node(1600)));
const TOUR_2 = node(500, node(400, null, node(600)), node(600, null, node(400)));

// 10 levels, 1,023 nodes. The root and every left child cost 100; every right child costs 200.
// Each complete tour costs 1000 plus 100 for each right turn.
const BIG_TOUR = fullTree(10, 100, 100, 200);

describe("longestChain", () => {
  test.each([
    { name: "readme-1", root: INVITES_1, expected: 3 },
    { name: "readme-2-one-long-chain", root: INVITES_2, expected: 4 },
    { name: "readme-3-one-node", root: node(5), expected: 1 },
    { name: "readme-4-empty-tree", root: null, expected: 0 },
    { name: "root-with-two-leaves", root: node(1, node(2), node(3)), expected: 2 },
    { name: "longest-chain-on-the-right", root: node(1, node(2), node(3, null, node(4, node(5)))), expected: 4 },
    { name: "chain-of-450", root: chain(450), expected: 450 },
    { name: "larger-551-nodes", root: fullTreeWithTail(), expected: 49 },
  ])("$name", ({ root, expected }) => {
    expect(longestChain(root)).toBe(expected);
  });
});

describe("tourForBudget", () => {
  test.each([
    { name: "readme-1", root: TOUR_1, budget: 3600, expected: [900, 1200, 1500] },
    { name: "readme-2-goes-right", root: TOUR_1, budget: 3200, expected: [900, 700, 1600] },
    { name: "readme-3-stops-before-a-leaf", root: TOUR_1, budget: 2100, expected: [] },
    { name: "readme-4-two-tours-match", root: TOUR_2, budget: 1500, expected: [500, 400, 600] },
    { name: "readme-5-empty-tree", root: null, budget: 1000, expected: [] },
    { name: "leftmost-leaf", root: TOUR_1, budget: 2900, expected: [900, 1200, 800] },
    { name: "one-node-matches", root: node(750), budget: 750, expected: [750] },
    { name: "one-node-does-not-match", root: node(750), budget: 700, expected: [] },
    {
      name: "larger-three-right-turns",
      root: BIG_TOUR,
      budget: 1300,
      expected: [...Array<number>(7).fill(100), 200, 200, 200],
    },
    { name: "larger-no-match", root: BIG_TOUR, budget: 1950, expected: [] },
  ] as { name: string; root: TreeNode | null; budget: number; expected: number[] }[])(
    "$name",
    ({ root, budget, expected }) => {
      expect(tourForBudget(root, budget)).toEqual(expected);
    },
  );
});
