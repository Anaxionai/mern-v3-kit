# Week 6: Counting and fast lookup with a Map or a Set

## The pattern in five lines

1. Walk the array once and remember what you have seen in a `Map` or a `Set`.
2. A `Set` answers "have I seen this before?" in O(1) time, with no second loop.
3. A `Map` maps each item to something you need later, such as a count or a position.
4. Reach for this pattern when a question asks about repeats, counts or a matching pair.
5. It takes O(n) time and O(n) extra space, against O(n²) for a loop inside a loop. See [the Big-O page](../big-o.md).

## Problem A (warm-up, 10 minutes): First repeated PNR

RailSeat receives booking requests one after another. Each request carries a PNR (the 10-character booking number), and a PNR should arrive only once. A repeat means a passenger pressed "Book" twice. Find the first request that repeats an earlier PNR, and return that PNR.

```ts
export function firstRepeat(pnrs: string[]): string
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `firstRepeat(["RS4K7Q2M9A", "RS8B1N5T3C", "RS4K7Q2M9A"])` | `"RS4K7Q2M9A"` | The third request repeats the first. |
| `firstRepeat(["RS4K7Q2M9A", "RS8B1N5T3C", "RS8B1N5T3C", "RS4K7Q2M9A"])` | `"RS8B1N5T3C"` | The third request is the first repeat. The fourth request comes later. |
| `firstRepeat(["RS4K7Q2M9A", "RS8B1N5T3C", "RS2D6W0Y8E"])` | `""` | Every PNR arrives once. |
| `firstRepeat([])` | `""` | There are no requests. |

**Rules**

- `pnrs` has 0 to 100,000 items. Each PNR has 10 characters: capital letters and digits.
- Return the PNR of the earliest request that repeats an earlier request.
- Return `""` (an empty string) when no PNR repeats. An empty array also returns `""`.
- Do not change the array `pnrs`.

## Problem B (main, 25 minutes): Two spends that match a payment

Ravi owes you for two of your spends, and he sent one UPI payment to cover both. PaisaLens has the array of your spends, in paise. Find the two spends whose amounts add up to Ravi's payment.

```ts
export function matchingPair(spends: number[], payment: number): [number, number]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `matchingPair([45000, 120000, 65000, 30000], 95000)` | `[2, 3]` | 65000 + 30000 is 95000. |
| `matchingPair([20000, 50000, 20000], 40000)` | `[0, 2]` | Two different spends can have the same amount. |
| `matchingPair([50000, 10000], 100000)` | `[-1, -1]` | One spend cannot count twice. |
| `matchingPair([], 50000)` | `[-1, -1]` | There are no spends. |

**Rules**

- `spends` has 0 to 100,000 items. Each item is a whole number of paise from 1 to 10,000,000.
- `payment` is a whole number of paise from 2 to 20,000,000.
- At most one pair of spends adds up to `payment`.
- Return the two positions as an array of two numbers, smaller position first. Positions start at 0. (Python returns a tuple here. TypeScript writes the same idea as the type `[number, number]`, but the value is an ordinary array.)
- The two spends must be at different positions, but they can have the same amount.
- Return `[-1, -1]` when no pair adds up to `payment`. An array with fewer than two items also returns `[-1, -1]`.
- Do not change the array `spends`.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. What should a `Map` or a `Set` remember for you, so that one pass is enough?
3. Which edge cases (unusual inputs, such as an empty array) could break your code? Name three.

## After the session

Write `countPairs(spends, payment)`. It counts every pair of positions whose amounts add up to `payment`, with no limit on how many pairs exist. Use a `Map` that counts each amount. Add two tests where one amount appears three times.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-06
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
