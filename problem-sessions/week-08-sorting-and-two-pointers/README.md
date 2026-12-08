# Week 8: Sort with a comparator, then two pointers

## The pattern in five lines

1. Sort first. `items.toSorted((a, b) => ...)` sorts a copy with a comparator (a function that says which of two items goes first). When the first value is equal, the comparator compares a second value.
2. Then place two pointers (positions you move along the array), often one at each end.
3. Move one pointer at a time, based on what you see, until the two pointers meet.
4. Reach for this pattern when you need a pair whose total must stay under a limit or come close to a target.
5. The sort is O(n log n) and the walk is O(n), so the whole method is O(n log n). See [the Big-O page](../big-o.md).

Two facts about JavaScript's sort matter this week:

- `sort()` and `toSorted()` with no comparator compare items as text, so `[25000, 129900].toSorted()` puts `129900` first. For numbers, always pass `(a, b) => a - b`.
- `sort()` changes the array you call it on. `toSorted()` returns a sorted copy and leaves the original alone. Both are stable: equal items keep their order.

## Problem A (warm-up, 10 minutes): Trains in departure order

RailSeat lists the trains from NDLS to BCT. Passengers want them in order of departure time, earliest first. When two trains leave at the same time, show the cheaper one first.

```ts
export type Train = { number: string; departs: string; fare: number };

export function departureOrder(trains: Train[]): string[]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `departureOrder([{ number: "12951", departs: "16:35", fare: 345000 }, { number: "12009", departs: "06:20", fare: 128500 }, { number: "22209", departs: "16:35", fare: 298000 }])` | `["12009", "22209", "12951"]` | Two trains leave at 16:35, so the cheaper one goes first. |
| `departureOrder([{ number: "11007", departs: "05:10", fare: 41000 }, { number: "11009", departs: "05:10", fare: 41000 }])` | `["11007", "11009"]` | The time and the fare are the same, so keep the given order. |
| `departureOrder([{ number: "12127", departs: "23:55", fare: 52000 }, { number: "12125", departs: "00:05", fare: 52000 }])` | `["12125", "12127"]` | 00:05 comes before 23:55. |
| `departureOrder([])` | `[]` | There are no trains. |

**Rules**

- `trains` has 0 to 100,000 items. Each item is an object `{ number, departs, fare }`. (Python uses a tuple here; a JavaScript object names each field, so you write `train.fare` and not `train[2]`.)
- `number` is a train number of 5 digits, such as `"12951"`.
- `departs` is a 24-hour time of 5 characters, from `"00:00"` to `"23:59"`.
- `fare` is a whole number of paise from 0 to 10,000,000.
- Sort by `departs`, earliest first. When two trains have the same `departs`, put the lower `fare` first.
- When two trains have the same `departs` and the same `fare`, keep them in the order of `trains`.
- Return the train numbers only. Return `[]` for an empty array.
- Do not change the array `trains`.

## Problem B (main, 25 minutes): Two gifts within a budget

Meera has a budget for two Diwali gifts, one for each parent. Her PaisaLens wishlist has the price of each gift, in paise. Find the largest total of two different gifts that is not more than her budget.

```ts
export function bestPairTotal(prices: number[], budget: number): number
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `bestPairTotal([49900, 129900, 89900, 25000], 150000)` | `139800` | 49900 + 89900 fits. 129900 + 25000 is 154900, which is over. |
| `bestPairTotal([60000, 40000, 60000], 120000)` | `120000` | Two gifts can have the same price, and the total can equal the budget. |
| `bestPairTotal([90000, 80000], 150000)` | `-1` | The only pair costs 170000. |
| `bestPairTotal([], 100000)` | `-1` | The wishlist is empty. |

**Rules**

- `prices` has 0 to 100,000 items. Each item is a whole number of paise from 1 to 10,000,000.
- `budget` is a whole number of paise from 1 to 20,000,000.
- The two gifts must be different items in the array, but they can have the same price.
- Return the largest total of two gifts that is less than or equal to `budget`.
- Return `-1` when every pair costs more than `budget`. An array with fewer than two items also returns `-1`.
- Do not change the array `prices`.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What does a sorted array tell you that the unsorted array cannot?
3. Which edge cases (unusual inputs, such as an empty array) could break your code? Name three.

## After the session

Write `bestThreeTotal(prices, budget)` for three different gifts. Sort once, fix the first gift, then use two pointers for the other two. What is its Big-O?

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-08
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
