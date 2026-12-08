// Week 17 problem session: trees level by level, and binary search trees.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-17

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
 * Return the staff ids level by level, from the root level down.
 *
 * Return one array for each level. Within a level, list the ids from left
 * to right.
 *
 * Return [] for an empty tree (`null`). Do not change the tree.
 */
export function staffByLevel(root: TreeNode | null): number[][] {
  throw new Error("TODO: write staffByLevel");
}

/**
 * Return true when the tree is a valid binary search tree.
 *
 * Every id in a node's left subtree must be smaller than the node's id.
 * Every id in its right subtree must be larger. Two equal ids anywhere in
 * the tree make it invalid.
 *
 * Return true for an empty tree (`null`). Do not change the tree.
 */
export function isValidBst(root: TreeNode | null): boolean {
  throw new Error("TODO: write isValidBst");
}
