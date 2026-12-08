# Week 20: Intervals that overlap

## The pattern in five lines

1. An interval (a stretch of time with a start and an end) is a pair `[start, end]`.
2. Sort the intervals by start, so that intervals that can overlap sit next to each other.
3. Walk the sorted array once and keep the end of the current block. Each next interval joins the block or starts a new one.
4. Reach for it for bookings, holds or time windows. First ask whether two intervals that touch (one ends where the next starts) overlap.
5. The sort is O(n log n) and the walk is O(n), so the total is O(n log n) time.

A pair is an array of exactly two numbers, typed `[number, number]`. Two JavaScript facts matter this week:

- `sort()` with no comparator turns each pair into text, so `[1080, 1150]` sorts before `[720, 750]` (`"1"` comes before `"7"`). Pass a comparator: `(a, b) => a[0] - b[0]`.
- `sort()` changes the array you call it on. `toSorted(compare)` returns a sorted copy and leaves the caller's array alone.

## Problem A (warm-up, 10 minutes): Can one rider take every order?

A TiffinTrack rider in Pune has accepted delivery windows for today. Each window is `[start, end]` in minutes after midnight, so `[720, 750]` runs from 12:00 to 12:30. The rider can do one delivery at a time. Check that no two windows overlap.

```ts
export function canDoAll(windows: [number, number][]): boolean
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `canDoAll([[720, 750], [780, 810], [750, 770]])` | `true` | One window ends at 750 and the next starts at 750. Touching windows do not overlap. |
| `canDoAll([[1140, 1170], [1080, 1150]])` | `false` | The window from 1080 to 1150 runs into the window from 1140 to 1170. |
| `canDoAll([[600, 660], [610, 620]])` | `false` | The second window sits inside the first. |
| `canDoAll([])` | `true` | The rider has no deliveries. |

**Rules**

- `windows` has 0 to 10,000 windows, in any order.
- In each window, `0 <= start < end <= 1440`.
- Two windows overlap when one starts before the other ends. Touching windows do not overlap.
- Return `true` when `windows` is empty.
- Do not change the array `windows` or the pairs in it. The tests check this.

## Problem B (main, 25 minutes): Merge seat holds

RailSeat holds seats in coach S4 while customers pay. Each hold is `[start, end]` in minutes after midnight, and holds from different customers can overlap. The operations team wants the periods when at least one seat in S4 was on hold. Merge the holds into these periods.

```ts
export function heldPeriods(holds: [number, number][]): [number, number][]
```

**Examples**

| Call | Returns | Why |
|---|---|---|
| `heldPeriods([[600, 610], [605, 615], [630, 640]])` | `[[600, 615], [630, 640]]` | The first two holds overlap. The third starts after a gap. |
| `heldPeriods([[700, 710], [600, 620], [610, 650]])` | `[[600, 650], [700, 710]]` | The holds can come in any order. |
| `heldPeriods([[600, 610], [610, 620]])` | `[[600, 620]]` | Touching holds join, because the coach had a hold all the time. |
| `heldPeriods([[500, 600], [520, 530]])` | `[[500, 600]]` | The second hold sits inside the first. |
| `heldPeriods([])` | `[]` | There are no holds. |

**Rules**

- `holds` has 0 to 10,000 holds, in any order.
- In each hold, `0 <= start < end <= 1440`.
- Join holds that overlap or touch. `[600, 610]` and `[610, 620]` become `[600, 620]`.
- Return the periods as pairs, sorted by start. No two periods in your answer may overlap or touch.
- Return `[]` when `holds` is empty.
- Do not change the array `holds` or the pairs in it. The tests check this.

## Say it aloud

Answer these three questions aloud for each problem before you write code.

1. What is the slow way to solve it, and what is its Big-O?
2. Once the array is sorted, what must you remember from the intervals before the current one?
3. Which edge cases (unusual inputs, such as touching intervals) could break your code? Name three.

## After the session

Write `mostAtOnce(holds)`, which returns the largest number of holds active at the same moment. Touching holds are not active at the same moment. Add two tests for it.

## Run the tests

Open a terminal in your practice copy of the `problem-sessions` folder and run:

```bash
npx vitest run week-20
```

Every test fails with `Error: TODO: ...` until you write your solutions in `problems.ts`. Do not change `problems.test.ts`.
