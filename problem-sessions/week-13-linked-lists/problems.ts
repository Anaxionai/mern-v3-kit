// Week 13 problem session: nodes and pointers.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-13

/**
 * One stop on a route: a station code and a pointer to the next stop.
 *
 * Two nodes are equal (`===`) only when they are the same node, so you can
 * keep nodes in a Set or use them as Map keys. Do not change this class.
 */
export class Node {
  value: string;
  next: Node | null;

  constructor(value: string, next: Node | null = null) {
    this.value = value;
    this.next = next;
  }
}

/**
 * Reverse the route and return its new first stop.
 *
 * Change the `next` pointers only. Do not create new nodes, and do not
 * change any `value`. Return null for an empty route.
 */
export function reverseRoute(head: Node | null): Node | null {
  throw new Error("TODO: write reverseRoute");
}

/**
 * Return the position where the route's loop begins, or -1 for no loop.
 *
 * The first stop is at position 0. Return the position of the first stop
 * that the walk reaches a second time. Return -1 when the route ends with
 * null, and for an empty route. Do not change any `next` pointer.
 */
export function loopStart(head: Node | null): number {
  throw new Error("TODO: write loopStart");
}
