# Week 17: Trees level by level, and binary search trees

## The pattern in five lines

1. Breadth-first search (BFS: visit the nodes level by level, nearest first) uses a queue (a line where the first item in is the first out).
2. Put the root in an array, read nodes from the front with a `head` index, and `push` their children at the back.
3. To keep the levels apart, count the nodes in the queue at the start of each round, and take exactly that many.
4. A binary search tree (BST) keeps smaller values to the left of each node and larger values to the right. A search goes one way at each node.
5. BFS takes O(n) time and O(w) extra space, where w is the widest level. A BST search takes O(h), where h is the height.

JavaScript has no built-in double-ended queue like Python's `collections.deque`. Use the week 10 queue: an array plus a `head` index, where `head += 1` removes the front item in O(1). Do not use `shift()`: it moves every other item one place, so it is O(n) and makes BFS O(n²). (The array keeps every node it ever held, so it uses O(n) memory, not O(w).)

## Problem A (warm-up, 10 minutes): Staff chart, level by level

TiffinTrack's Pune team forms a tree. The city lead is the root, and each person manages at most two people. List the staff ids level by level, from the top down. Within a level, list them from left to right.

`problems.ts` gives you the same `TreeNode` class as last week. Each node holds a staff id in `value`. Do not change it.

```ts
export class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(value: number, left: TreeNode | null = null, right: TreeNode | null = null) { ... }
}

export function staffByLevel(root: TreeNode | null): number[][]
```

The examples use these two trees:

```text
team1:               team2:

        1               7
      /   \            /
     2     3          8
    / \     \          \
   4   5     6          9
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `staffByLevel(team1)` | `[[1], [2, 3], [4, 5, 6]]` | The tree has three levels. |
| `staffByLevel(team2)` | `[[7], [8], [9]]` | Each level has one person. |
| `staffByLevel(new TreeNode(5))` | `[[5]]` | The city lead manages nobody. |
| `staffByLevel(null)` | `[]` | The tree is empty. |

**Rules**

- The tree has 0 to 10,000 nodes and at most 500 levels.
- Return one array for each level, from the root level down.
- Within a level, list the ids from left to right.
- Return `[]` for an empty tree (`null`).
- Do not change the tree.

## Problem B (main, 25 minutes): Check the booking tree

RailSeat keeps today's booking ids in a BST. Every id in a node's left subtree (the tree below its left child) must be smaller than the node's id. Every id in its right subtree must be larger. An import script had a bug, so check whether the tree is still a valid BST.

```ts
export function isValidBst(root: TreeNode | null): boolean
```

The examples use these three trees:

```text
bookings1:             bookings2:             bookings3:

        50                     50                  50
       /  \                   /  \                /
     30    70               30    70            50
    /  \     \             /  \
  20    40    90         20    60
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `isValidBst(bookings1)` | `true` | Every node keeps the rule. |
| `isValidBst(bookings2)` | `false` | 60 sits in the left subtree of 50, but 60 is larger than 50. |
| `isValidBst(bookings3)` | `false` | Booking ids must be different, so 50 cannot sit below 50. |
| `isValidBst(new TreeNode(42))` | `true` | One node keeps the rule. |
| `isValidBst(null)` | `true` | An empty tree breaks no rule. |

**Rules**

- The tree has 0 to 10,000 nodes and at most 500 levels.
- Each booking id is a whole number from 1 to 10,000,000.
- The rule covers the whole subtree, not only a node's own children.
- Two equal ids anywhere in the tree make it invalid.
- Return `true` for an empty tree (`null`).
- Do not change the tree.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What must you keep in the queue, or pass down to each node, so that one visit per node is enough?
3. Which edge cases (unusual inputs, such as an empty tree) could break your code? Name three.

## After the session

Write `zigzagLevels(root)`. It lists level 1 (the root) from left to right and level 2 from right to left, then keeps switching direction at each level. Add two tests, one with three levels and one with an empty tree.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-17
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
