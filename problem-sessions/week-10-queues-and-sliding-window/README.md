# Week 10: Queues and a window that slides

## The pattern in five lines

1. A queue (a line where the first item in is the first item out) in JavaScript is an array plus a `head` index (the position of the front item).
2. `push` adds at the back in O(1) time, and `head += 1` removes the front item in O(1) time. `shift()` also removes the front item, but it moves every other item one place, so it is O(n).
3. A sliding window (a run of neighbouring items that moves along the array) takes in the new item and drops the oldest.
4. Reach for a window when a question asks about recent items, such as the last 60 seconds, or the best run in a row.
5. Each item enters the window once and leaves once, so the walk is O(n), not O(n × k) for a window of k items. See [the Big-O page](../big-o.md).

JavaScript has no built-in double-ended queue like Python's `collections.deque`. The array-and-`head` queue covers this week: it never removes items from memory, so it uses O(n) space where a deque uses only the window's size.

## Problem A (warm-up, 10 minutes): Clicks in the last minute

Shortly's rate limiter (the code that blocks a link that gets too many clicks too fast) needs a count of recent clicks. You get the time of each click, in seconds, in order. For each click, count the clicks in the 60 seconds that end at that click.

```ts
export function clicksInLastMinute(times: number[]): number[]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `clicksInLastMinute([0, 10, 59, 60, 125])` | `[1, 2, 3, 3, 1]` | At second 60, the window is seconds 1 to 60, so the click at 0 has left. |
| `clicksInLastMinute([30, 30, 30])` | `[1, 2, 3]` | Clicks in the same second all count. |
| `clicksInLastMinute([0, 100, 200])` | `[1, 1, 1]` | Each click is alone in its minute. |
| `clicksInLastMinute([])` | `[]` | There are no clicks. |

**Rules**

- `times` has 0 to 100,000 items. Each item is a whole number of seconds from 0 to 1,000,000,000.
- `times` never goes down: each time is equal to or greater than the one before.
- For a click at second `t`, count that click and the earlier clicks in the array with a time from `t - 59` to `t`.
- Return an array of the same length as `times`. Return `[]` for an empty array.
- Do not change the array `times`.

## Problem B (main, 25 minutes): Longest run of days within a limit

PaisaLens shows how much you spent on each day, in paise. You want the longest run of days in a row whose total spending stays within a limit. Return how many days that run lasts.

```ts
export function longestWithinLimit(spends: number[], limit: number): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `longestWithinLimit([20000, 5000, 15000, 40000, 10000, 10000, 5000], 30000)` | `3` | The last three days cost 25000 together. |
| `longestWithinLimit([1000, 1000, 1000], 5000)` | `3` | All three days fit. |
| `longestWithinLimit([60000, 75000], 50000)` | `0` | Each day alone costs more than the limit. |
| `longestWithinLimit([], 10000)` | `0` | There are no days. |

**Rules**

- `spends` has 0 to 100,000 items. Each item is a whole number of paise from 0 to 10,000,000. A day with no spending is 0.
- `limit` is a whole number of paise from 0 to 1,000,000,000.
- A run is one or more days next to each other. Its total must be less than or equal to `limit`.
- Return the number of days in the longest run. Return `0` when no single day fits. An empty array also returns `0`.
- Do not change the array `spends`.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What enters the window, what leaves it, and what do you keep up to date as it slides?
3. Which edge cases (unusual inputs, such as an empty array) could break your code? Name three.

## After the session

Write `bestWeek(spends)`, which returns the highest total for any 7 days in a row. Keep the window total up to date as it slides, with no `reduce` or inner loop that adds up the window.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-10
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
