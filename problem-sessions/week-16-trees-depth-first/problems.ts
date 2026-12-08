// Week 16 problem session: trees and depth-first search.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-16

/** One node of a binary tree. Do not change this class. */
export class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(value: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

/**
 * Return how many members sit on the longest chain from the root to a leaf.
 *
 * `root` is the first member of a Shortly invite tree. A leaf is a member
 * who invited nobody. Count the members on the chain, not the links.
 *
 * Return 0 for an empty tree (`null`). Do not change the tree.
 */
export function longestChain(root: TreeNode | null): number {
  throw new Error("TODO: write longestChain");
}

/**
 * Return the costs of a complete tour that adds up to exactly `budget`.
 *
 * Each node holds the cost of one day of a RailSeat tour, in rupees. A
 * complete tour runs from the root to a leaf. Return its costs in tour
 * order, from the root to the leaf.
 *
 * When more than one tour matches, return the one that goes left at the
 * first city where the tours split. Return [] when no tour matches, and
 * for an empty tree. Do not change the tree.
 */
export function tourForBudget(root: TreeNode | null, budget: number): number[] {
  throw new Error("TODO: write tourForBudget");
}
