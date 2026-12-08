# Week 15: Heaps and the top k

## The pattern in five lines

1. A heap (an array kept in an order where the item that must come out first is always at position 0) answers "what is the next smallest?" fast.
2. `push` and `pop` on a heap take O(log n) time, and building a heap from n items takes O(n).
3. The item your comparator puts first comes out first. For the biggest first, compare the other way round: `(a, b) => b - a`.
4. Reach for a heap when you need the next smallest item again and again, or the top k of many items.
5. The top k by heap costs O(n + k log n), against O(n log n) to sort everything. See [the Big-O page](../big-o.md).

## The heap you get

JavaScript has no built-in heap (Python has the `heapq` module). `problems.ts` gives you a small `MinHeap` class, so this week you practise using a heap, not building one. Read its code: it is about 50 lines. If you finish early, write your own and run the tests again.

```ts
const free = new MinHeap<number>((a, b) => a - b, [3, 1, 2]); // compare like sort(); start items are optional
free.push(0);   // O(log n)
free.peek();    // 0: the first item, not removed, O(1)
free.pop();     // 0: removes and returns the first item, O(log n); undefined when empty
free.size;      // 3
```

The comparator works like the one you pass to `sort`: a negative result means `a` comes out before `b`.

## Problem A (warm-up, 10 minutes): Lowest free seat

RailSeat gives each new booking in a coach the lowest free seat number. Seats are numbered from 1 to `seatCount`, and all are free at the start. A request of `0` is a new booking. Any other request is the number of a seat that a passenger cancelled, so it is free again.

```ts
export function giveSeats(seatCount: number, requests: number[]): number[]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `giveSeats(3, [0, 0, 0])` | `[1, 2, 3]` | Each booking gets the lowest free seat. |
| `giveSeats(3, [0, 0, 1, 0, 0])` | `[1, 2, 1, 3]` | Seat 1 is cancelled, so the third booking gets it. |
| `giveSeats(1, [0, 0])` | `[1, -1]` | The coach is full for the second booking. |
| `giveSeats(5, [])` | `[]` | There are no requests. |

**Rules**

- `seatCount` is a whole number from 1 to 100,000.
- `requests` has 0 to 100,000 items. Each item is `0` or a seat number from 1 to `seatCount`.
- A cancelled seat is always a seat that is booked at that moment.
- Return the seat given to each booking, in order. A booking that finds no free seat gets `-1`.
- Cancellations add nothing to the answer.
- Do not change the array `requests`.

## Problem B (main, 25 minutes): Top links by clicks

Shortly's analytics page shows the top 10 links by clicks. The click log has one short code for each click. Return the k codes with the most clicks, most clicks first. When two codes have the same number of clicks, put them in alphabetical order.

```ts
export function topLinks(clicks: string[], k: number): string[]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `topLinks(["dl7", "mb2", "dl7", "ch9", "mb2", "dl7"], 2)` | `["dl7", "mb2"]` | `dl7` has 3 clicks and `mb2` has 2. |
| `topLinks(["pq1", "ab3", "pq1", "ab3", "zz9"], 2)` | `["ab3", "pq1"]` | Both have 2 clicks, so alphabetical order decides. |
| `topLinks(["kl5", "kl5"], 3)` | `["kl5"]` | There is one code, so the answer is shorter than 3. |
| `topLinks([], 10)` | `[]` | There are no clicks. |

**Rules**

- `clicks` has 0 to 1,000,000 items. Each code has 1 to 10 small letters and digits.
- `k` is a whole number from 1 to 1,000.
- Return at most `k` codes, most clicks first.
- When two codes have the same number of clicks, the one that comes first in alphabetical order goes first. JavaScript's `<` on strings gives this order, with digits before letters.
- Return fewer than `k` codes when there are fewer than `k` different codes. Return `[]` for an empty array.
- Do not change the array `clicks`.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. Which item must come out first each time, and what comparator puts it on top of the heap?
3. Which edge cases (unusual inputs, such as an empty array) could break your code? Name three.

## After the session

The analytics page refreshes every minute while clicks keep arriving. Write a class `TopLinks` with `addClick(code)` and `top(k)`. Which method should be fast, and why?

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-15
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
