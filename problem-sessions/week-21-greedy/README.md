# Week 21: Greedy choices, and why they are safe

## The pattern in five lines

1. A greedy algorithm (one that takes the best-looking choice at each step and never goes back) is often a sort, then one pass.
2. The hard part is the proof: say why your choice can never be worse than any other choice.
3. The usual proof is an exchange: take any best answer, swap in your greedy choice, and show the answer is still as good.
4. Reach for it when a choice now never limits later choices more than the other options would. Test your rule on small cases first, because many greedy rules are wrong.
5. Most greedy solutions take O(n log n) time for the sort, then O(n) for the pass.

Remember from week 8: `sort()` with no comparator sorts numbers as text (`[12, 5, 30, 8]` becomes `[12, 30, 5, 8]`), and `sort()` changes the caller's array. Use `toSorted((a, b) => a - b)`.

## Problem A (warm-up, 10 minutes): Most videos on the free plan

ReelPipe's free plan encodes up to `freeMinutes` of video each day. Each upload in the queue has a length in whole minutes. You may pick any uploads, in any order. Find the largest number of uploads that fit in the free minutes.

```ts
export function mostVideos(lengths: number[], freeMinutes: number): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `mostVideos([12, 5, 30, 8], 25)` | `3` | 5 + 8 + 12 = 25, which fits exactly. |
| `mostVideos([40, 10, 10, 25], 50)` | `3` | 10 + 10 + 25 = 45. Picking 40 first leaves room for only one more upload. |
| `mostVideos([60, 45], 30)` | `0` | Each upload is longer than 30 minutes. |
| `mostVideos([], 100)` | `0` | The queue is empty. |

**Rules**

- `lengths` has 0 to 10,000 items. Each item is a whole number of minutes from 1 to 600.
- `freeMinutes` is a whole number from 0 to 1,000,000.
- The total length of the uploads you pick must be equal to or less than `freeMinutes`.
- Return `0` when `lengths` is empty.
- Do not change the array `lengths`. The tests check this.

## Problem B (main, 25 minutes): Most bookings for one retiring room

RailSeat rents out one retiring room (a rest room for passengers) at Pune Junction by the hour. Each request is a pair `[start, end]` in hours after Monday 00:00. The room takes one guest at a time. Find the largest number of requests the room can accept with no two overlapping.

```ts
export function mostBookings(requests: [number, number][]): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `mostBookings([[0, 10], [2, 4], [4, 8], [9, 12]])` | `3` | Accept [2, 4], [4, 8] and [9, 12]. One guest leaves at 4 and the next arrives at 4. |
| `mostBookings([[0, 6], [5, 8], [7, 14]])` | `2` | Accept [0, 6] and [7, 14]. Taking the shortest request, [5, 8], first leaves room for nothing else. |
| `mostBookings([[0, 50], [1, 3], [3, 5]])` | `2` | Accept [1, 3] and [3, 5]. Taking the earliest start, [0, 50], first gives only 1. |
| `mostBookings([[20, 30], [5, 25], [28, 40], [30, 36]])` | `2` | For example, accept [5, 25] and [30, 36]. No three requests fit together. |
| `mostBookings([])` | `0` | There are no requests. |

**Rules**

- `requests` has 0 to 10,000 requests, in any order.
- In each request, `0 <= start < end <= 168`.
- Two requests overlap when one starts before the other ends. Touching requests do not overlap.
- Return `0` when `requests` is empty.
- Do not change the array `requests` or the pairs in it. The tests check this.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. Which choice will you make first, and why can that choice never be a mistake?
3. Which edge cases (unusual inputs, such as an exact fit) could break your code? Name three.

## After the session

Change `mostBookings` so that it returns the accepted requests themselves, sorted by start. When two answers are equally large, return any one of them. Add two tests.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-21
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
