# Week 16: Trees and depth-first search

## The pattern in five lines

1. A binary tree (nodes where each node has at most two children) starts at one root node at the top.
2. Depth-first search (DFS: follow one branch to its end, then come back and try the next) visits every node.
3. Write DFS as recursion: get the answer for the left subtree (the tree below the left child), then the right, then combine them.
4. Reach for it when the answer at a node depends on its children, or on the path from the root down to it.
5. DFS visits each node once: O(n) time, and O(h) extra space for the calls, where h is the height (the number of levels).

## Problem A (warm-up, 10 minutes): Longest invite chain

Shortly lets each new member invite at most two friends. The invite tree has the first member at the root, and a member's children are the friends they invited. Find how many members sit on the longest chain, from the root down to a leaf (a member who invited nobody).

`problems.ts` gives you this `TreeNode` class. Each node holds a member id in `value`. Do not change it.

```ts
export class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(value: number, left: TreeNode | null = null, right: TreeNode | null = null) { ... }
}

export function longestChain(root: TreeNode | null): number
```

The examples use these two trees:

```text
invites1:           invites2:

      1               10
     / \                \
    2   3                20
   /                       \
  4                         30
                              \
                               40
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `longestChain(invites1)` | `3` | The chain 1, 2, 4 has three members. |
| `longestChain(invites2)` | `4` | Each member invited one friend, so the whole tree is one chain. |
| `longestChain(new TreeNode(5))` | `1` | The root is also a leaf. |
| `longestChain(null)` | `0` | The tree is empty. |

**Rules**

- The tree has 0 to 10,000 nodes and at most 500 levels.
- An empty tree is `null`. Return `0` for an empty tree.
- Count the members on the chain, not the links between them.
- Do not change the tree.

## Problem B (main, 25 minutes): A tour for the budget

RailSeat sells holiday tours by train. A tour starts in the root city, and after each city it goes on to one of at most two next cities. Each node holds the cost of the day in that city, in rupees. Find a complete tour, from the root to a leaf, whose costs add up to exactly the customer's budget.

```ts
export function tourForBudget(root: TreeNode | null, budget: number): number[]
```

The examples use these two trees:

```text
tour1:                         tour2:

           900                      500
          /   \                    /   \
      1200     700              400     600
      /  \        \               \       \
   800    1500    1600            600     400
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `tourForBudget(tour1, 3600)` | `[900, 1200, 1500]` | 900 + 1200 + 1500 = 3600. |
| `tourForBudget(tour1, 3200)` | `[900, 700, 1600]` | This tour goes right at the root. |
| `tourForBudget(tour1, 2100)` | `[]` | 900 + 1200 = 2100, but 1200 is not a leaf, so that tour is not complete. |
| `tourForBudget(tour2, 1500)` | `[500, 400, 600]` | Two tours cost 1500. This one goes left at the root. |
| `tourForBudget(null, 1000)` | `[]` | The tree is empty. |

**Rules**

- The tree has 0 to 10,000 nodes and at most 500 levels.
- Each cost is a whole number of rupees from 1 to 10,000. `budget` is a whole number from 1 to 5,000,000.
- A complete tour ends at a leaf. A tour that stops at a city with a next city does not count.
- Return the costs in tour order, from the root to the leaf.
- When more than one tour matches, return the one that goes left at the first city where the tours split.
- Return `[]` when no tour matches. Return `[]` for an empty tree.
- Do not change the tree.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What does each recursive call need from its parent, and what does it give back?
3. Which edge cases (unusual inputs, such as an empty tree) could break your code? Name three.

## After the session

Write `countTours(root, budget)`, which returns how many complete tours cost exactly `budget`. Add two tests: one tree with no matching tour, and one tree with three matching tours.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-16
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
