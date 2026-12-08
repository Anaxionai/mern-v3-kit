// Week 15 problem session: heaps and the top k.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-15

/**
 * A binary heap. The item that `compare` puts first is always on top.
 *
 * JavaScript has no built-in heap, so this one is given. Use it as it is.
 * `compare(a, b)` works like the comparator for `sort`: a negative result
 * means `a` comes out before `b`.
 */
export class MinHeap<T> {
  private items: T[];
  private compare: (a: T, b: T) => number;

  /** Build a heap from `items` (optional) in O(n) time. */
  constructor(compare: (a: T, b: T) => number, items: Iterable<T> = []) {
    this.compare = compare;
    this.items = [...items];
    for (let i = Math.floor(this.items.length / 2) - 1; i >= 0; i--) {
      this.siftDown(i);
    }
  }

  /** The number of items in the heap. */
  get size(): number {
    return this.items.length;
  }

  /** Return the first item without removing it, or undefined when empty. O(1). */
  peek(): T | undefined {
    return this.items[0];
  }

  /** Add an item. O(log n). */
  push(item: T): void {
    this.items.push(item);
    let child = this.items.length - 1;
    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);
      if (this.compare(this.items[child], this.items[parent]) >= 0) break;
      [this.items[child], this.items[parent]] = [this.items[parent], this.items[child]];
      child = parent;
    }
  }

  /** Remove and return the first item, or undefined when empty. O(log n). */
  pop(): T | undefined {
    if (this.items.length === 0) return undefined;
    const top = this.items[0];
    const last = this.items.pop() as T;
    if (this.items.length > 0) {
      this.items[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  private siftDown(start: number): void {
    let parent = start;
    while (true) {
      const left = 2 * parent + 1;
      const right = left + 1;
      let first = parent;
      if (left < this.items.length && this.compare(this.items[left], this.items[first]) < 0) first = left;
      if (right < this.items.length && this.compare(this.items[right], this.items[first]) < 0) first = right;
      if (first === parent) return;
      [this.items[first], this.items[parent]] = [this.items[parent], this.items[first]];
      parent = first;
    }
  }
}

/**
 * Return the seat given to each booking, in order.
 *
 * Seats are numbered from 1 to `seatCount`, and all are free at the
 * start. A request of 0 is a booking: give it the lowest free seat, or -1
 * when no seat is free. Any other request is a cancelled seat, which is
 * free again. Cancellations add nothing to the answer.
 *
 * Do not change `requests`.
 */
export function giveSeats(seatCount: number, requests: number[]): number[] {
  throw new Error("TODO: write giveSeats");
}

/**
 * Return the `k` codes with the most clicks, most clicks first.
 *
 * `clicks` has one short code for each click. When two codes have the
 * same number of clicks, the code that comes first in alphabetical order
 * goes first.
 *
 * Return fewer than `k` codes when there are fewer different codes.
 * Return [] for an empty array. Do not change `clicks`.
 */
export function topLinks(clicks: string[], k: number): string[] {
  throw new Error("TODO: write topLinks");
}
