# Week 23: Dynamic programming with two-dimensional tables

## The pattern in five lines

1. Some problems need a table with two dimensions: the rows and columns of a grid, or the letters of two words.
2. Cell `[i][j]` holds the answer to a smaller problem, for example the first `i` letters of one word and the first `j` of the other.
3. Fill each cell from cells you have already filled, usually the cell above, the cell to the left and the cell diagonally above-left.
4. Reach for it when a problem compares two strings, or moves through a grid one cell at a time. Fill the first row and column by hand.
5. A table with m rows and n columns takes O(m × n) time and O(m × n) space.

Build a table with `Array.from({ length: rows }, () => new Array(cols).fill(0))`. Do not write `new Array(rows).fill(new Array(cols).fill(0))`: `fill` puts the same inner array in every row, so a change to one row changes them all.

## Problem A (warm-up, 10 minutes): Routes through Hinjewadi

A TiffinTrack rider crosses a grid of lanes in Hinjewadi. The kitchen is at the top-left junction and the customer is at the bottom-right junction. To save time, the rider moves only right or down. Some junctions are closed for road works. Count the different routes.

```ts
export function countRoutes(grid: string[]): bigint
```

Each string is one row of junctions: `.` is open and `#` is closed.

**Examples**

| Call | Returns | Why |
|---|---|---|
| `countRoutes(["...", "...", "..."])` | `6n` | Every route makes 2 moves right and 2 moves down, in some order. |
| `countRoutes(["...", ".#.", "..."])` | `2n` | The closed middle junction leaves the two routes along the edges. |
| `countRoutes(["..#.", "....", "#...", "...."])` | `12n` | Two corners are closed, but 12 routes still reach the customer. |
| `countRoutes(["#..", "...", "..."])` | `0n` | The kitchen's own junction is closed. |
| `countRoutes([])` | `0n` | There is no grid. |

**Rules**

- `grid` has 0 to 100 rows. Every row has the same length, from 1 to 100.
- Each character is `.` (open) or `#` (closed).
- The rider starts at the top-left junction, ends at the bottom-right junction, and moves only right or down.
- Return `0n` when `grid` is empty, or when the first or the last junction is closed.
- Return `1n` for a grid with one open junction.
- The answer can be very large: an open 100 × 100 grid has a 59-digit number of routes. A `number` is exact only up to about 9 × 10^15, so return a `bigint` (see week 22) with the exact count.

## Problem B (main, 25 minutes): Fix a station name

RailSeat's station search must cope with typing mistakes. One edit adds a letter, removes a letter or changes one letter into another. Find the fewest edits that turn what the customer typed into a real station name.

```ts
export function editDistance(typed: string, name: string): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `editDistance("bhopl", "bhopal")` | `1` | Add the letter `a`. |
| `editDistance("nagpure", "nagpur")` | `1` | Remove the last `e`. |
| `editDistance("kanpur", "jaipur")` | `2` | Change `k` to `j` and `n` to `i`. |
| `editDistance("madgaon", "margao")` | `2` | Change `d` to `r`, then remove the last `n`. |
| `editDistance("pune", "pune")` | `0` | The names already match. |
| `editDistance("", "agra")` | `4` | Add all four letters. |

**Rules**

- `typed` and `name` each have 0 to 300 characters.
- They use lowercase letters `a` to `z` and spaces. A space counts as a letter.
- Each edit costs 1: add one letter, remove one letter, or change one letter into another.
- Return `name.length` when `typed` is empty, and `typed.length` when `name` is empty.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What does one cell of your table mean, and which cells do you build it from?
3. Which edge cases (unusual inputs, such as an empty string) could break your code? Name three.

## After the session

Change `editDistance` so that changing a letter costs 2, while adding or removing a letter still costs 1. Find a pair of names whose answer changes, and add two tests.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-23
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
