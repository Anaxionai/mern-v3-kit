// Tests for the week 17 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-17

import { describe, expect, test } from "vitest";

import { isValidBst, staffByLevel, TreeNode } from "./problems.ts";

const node = (value: number, left: TreeNode | null = null, right: TreeNode | null = null): TreeNode =>
  new TreeNode(value, left, right);

/** Build a full tree numbered level by level: node k has children 2k and 2k + 1. */
function numberedTree(number: number, last: number): TreeNode | null {
  if (number > last) {
    return null;
  }
  return node(number, numberedTree(2 * number, last), numberedTree(2 * number + 1, last));
}

/** Build a valid BST that holds every id from `low` to `high`. */
function balancedBst(low: number, high: number): TreeNode | null {
  if (low > high) {
    return null;
  }
  const middle = Math.floor((low + high) / 2);
  return node(middle, balancedBst(low, middle - 1), balancedBst(middle + 1, high));
}

/** Build a chain 1, 2, 3, ... where each node is the right child of the one before. */
function rightChain(length: number): TreeNode | null {
  let root: TreeNode | null = null;
  for (let value = length; value >= 1; value--) {
    root = node(value, null, root);
  }
  return root;
}

/**
 * A valid BST of ids 1 to 1,023, then the largest id in the root's left subtree becomes 600.
 *
 * 600 is larger than its parent, so the local check passes. It is also larger than the root, 512.
 */
function bstWithOneBadId(): TreeNode | null {
  const root = balancedBst(1, 1023) as TreeNode;
  let here = root.left as TreeNode;
  while (here.right !== null) {
    here = here.right;
  }
  here.value = 600;
  return root;
}

/** The ids 2^level to 2^(level + 1) - 1, one array per level. */
function numberedLevels(levels: number): number[][] {
  const result: number[][] = [];
  for (let level = 0; level < levels; level++) {
    const ids: number[] = [];
    for (let id = 2 ** level; id < 2 ** (level + 1); id++) {
      ids.push(id);
    }
    result.push(ids);
  }
  return result;
}

// The trees drawn in README.md.
const TEAM_1 = node(1, node(2, node(4), node(5)), node(3, null, node(6)));
const TEAM_2 = node(7, node(8, null, node(9)));

const BOOKINGS_1 = node(50, node(30, node(20), node(40)), node(70, null, node(90)));
const BOOKINGS_2 = node(50, node(30, node(20), node(60)), node(70));
const BOOKINGS_3 = node(50, node(50));

describe("staffByLevel", () => {
  test.each([
    { name: "readme-1", root: TEAM_1, expected: [[1], [2, 3], [4, 5, 6]] },
    { name: "readme-2-one-per-level", root: TEAM_2, expected: [[7], [8], [9]] },
    { name: "readme-3-one-node", root: node(5), expected: [[5]] },
    { name: "readme-4-empty-tree", root: null, expected: [] },
    { name: "right-children-only", root: rightChain(3), expected: [[1], [2], [3]] },
    {
      name: "uneven-branches",
      root: node(1, node(2, node(4, node(8))), node(3, null, node(7))),
      expected: [[1], [2, 3], [4, 7], [8]],
    },
    { name: "same-id-repeated", root: node(5, node(5), node(5)), expected: [[5], [5, 5]] },
    { name: "larger-1023-nodes", root: numberedTree(1, 1023), expected: numberedLevels(10) },
  ] as { name: string; root: TreeNode | null; expected: number[][] }[])("$name", ({ root, expected }) => {
    expect(staffByLevel(root)).toEqual(expected);
  });
});

describe("isValidBst", () => {
  test.each([
    { name: "readme-1-valid", root: BOOKINGS_1, expected: true },
    { name: "readme-2-grandchild-breaks-the-rule", root: BOOKINGS_2, expected: false },
    { name: "readme-3-equal-ids", root: BOOKINGS_3, expected: false },
    { name: "readme-4-one-node", root: node(42), expected: true },
    { name: "readme-5-empty-tree", root: null, expected: true },
    { name: "left-child-too-large", root: node(10, node(15)), expected: false },
    {
      name: "right-subtree-holds-a-smaller-id",
      root: node(50, node(30), node(70, node(45), node(80))),
      expected: false,
    },
    { name: "chain-of-300", root: rightChain(300), expected: true },
    { name: "larger-1023-nodes-valid", root: balancedBst(1, 1023), expected: true },
    { name: "larger-1023-nodes-one-bad-id", root: bstWithOneBadId(), expected: false },
  ] as { name: string; root: TreeNode | null; expected: boolean }[])("$name", ({ root, expected }) => {
    expect(isValidBst(root)).toBe(expected);
  });
});
