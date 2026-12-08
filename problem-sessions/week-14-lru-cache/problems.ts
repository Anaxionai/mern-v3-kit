// Week 14 problem session: a cache from a Map and its order.
//
// Write your solutions in this file. Use plain TypeScript: no npm packages.
// Run the tests from the problem-sessions folder with: npx vitest run week-14
//
// Add the fields you need to each class, and replace each `throw`.

/**
 * A cache of short links that evicts the link added first.
 *
 * It holds at most `capacity` links. A `get` does not change the order.
 * A `put` that changes the URL of a cached code keeps that code's place.
 */
export class OldestFirstCache {
  /** Make an empty cache with room for `capacity` links. */
  constructor(capacity: number) {
    throw new Error("TODO: write OldestFirstCache");
  }

  /** Return the URL for `code`, or undefined when the code is not cached. */
  get(code: string): string | undefined {
    throw new Error("TODO: write OldestFirstCache.get");
  }

  /**
   * Add a link, or change the URL of a cached code.
   *
   * When a new code arrives and the cache is full, first evict the link
   * that was added first.
   */
  put(code: string, url: string): void {
    throw new Error("TODO: write OldestFirstCache.put");
  }
}

/**
 * A cache of short links that evicts the least recently used link.
 *
 * It holds at most `capacity` links. A `get` that finds the link, and
 * every `put`, make that link the most recent. A miss changes nothing.
 */
export class LeastRecentCache {
  /** Make an empty cache with room for `capacity` links. */
  constructor(capacity: number) {
    throw new Error("TODO: write LeastRecentCache");
  }

  /** Return the URL for `code`, or undefined when the code is not cached. */
  get(code: string): string | undefined {
    throw new Error("TODO: write LeastRecentCache.get");
  }

  /**
   * Add a link, or change the URL of a cached code.
   *
   * When a new code arrives and the cache is full, first evict the least
   * recently used link.
   */
  put(code: string, url: string): void {
    throw new Error("TODO: write LeastRecentCache.put");
  }
}
