# Week 22: Dynamic programming in one dimension

## The pattern in five lines

1. Dynamic programming (DP: solve each smaller problem once and remember its answer) fits when the same smaller problems come back again and again.
2. First write the answer for size `i` using the answers for smaller sizes. This rule is the recurrence (the formula that links each size to smaller sizes).
3. Then fill an array from the smallest size up, so each answer is ready before you need it. Set the first one or two values by hand.
4. Reach for it when a plain recursion solves the same smaller problem many times, or when a greedy rule fails on a small example.
5. A one-dimensional table takes O(n) time and O(n) space. Node stops recursion at about 10,000 nested calls (`RangeError: Maximum call stack size exceeded`), so prefer a loop for long inputs.

## Problem A (warm-up, 10 minutes): Climb the footbridge

The footbridge at Pune Junction has `steps` steps. A porter (a worker who carries luggage) starts on the ground and climbs one or two steps at a time. Some steps are broken, and he must never stand on one. Count the different ways he can reach the top step.

```ts
export function waysToClimb(steps: number, broken: number[]): bigint
```

The count grows fast: 90 steps give 4,660,046,610,375,530,309 ways. A JavaScript `number` is exact only up to `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991), so above about 77 steps it rounds the answer. Return a `bigint` (a whole number of any size): write `1n` and `0n` for the starting values, and `+` works between two `bigint`s. You cannot mix a `bigint` and a `number` in one sum.

**Examples**

| Call | Returns | Why |
|---|---|---|
| `waysToClimb(4, [])` | `5n` | 1+1+1+1, 1+1+2, 1+2+1, 2+1+1 and 2+2. |
| `waysToClimb(5, [3])` | `2n` | He must jump from step 2 to step 4. The ways are 1+1+2+1 and 2+2+1. |
| `waysToClimb(3, [1, 2])` | `0n` | He cannot get past steps 1 and 2. |
| `waysToClimb(0, [])` | `1n` | He is already at the top, and that counts as one way. |

**Rules**

- `steps` is a whole number from 0 to 90.
- `broken` holds 0 to `steps` different step numbers, each from 1 to `steps`. The ground is step 0 and is never broken.
- Return `0n` when the top step is broken.
- Return `1n` when `steps` is 0.
- Do not change the array `broken`. The tests check this.

## Problem B (main, 25 minutes): Best pay without back-to-back shifts

A TiffinTrack rider sees the pay for each delivery shift today, in order, in rupees. A safety rule says a rider must rest after each shift, so the rider cannot work two neighbouring shifts. Find the most pay the rider can earn today.

```ts
export function bestPay(shifts: number[]): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `bestPay([300, 500, 450, 200])` | `750` | Work the first and third shifts: 300 + 450. |
| `bestPay([500, 600, 500])` | `1000` | Work the first and last shifts. Taking the best-paid shift, 600, first gives only 600. |
| `bestPay([600, 100, 100, 600])` | `1200` | The first and last shifts are not neighbours. |
| `bestPay([450])` | `450` | There is one shift. |
| `bestPay([])` | `0` | There are no shifts. |

**Rules**

- `shifts` has 0 to 10,000 items. Each item is a whole number of rupees from 0 to 5,000.
- Two shifts are neighbours when they sit next to each other in the array.
- The rider can skip any number of shifts in a row.
- Return `0` when `shifts` is empty.
- Do not change the array `shifts`. The tests check this.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What is the answer for size `i`, written with the answers for smaller sizes?
3. Which edge cases (unusual inputs, such as an empty array) could break your code? Name three.

## After the session

Change `bestPay` so that the shifts form a loop: the last shift of the day and the first shift count as neighbours. Add two tests, one where this rule changes the answer.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-22
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
