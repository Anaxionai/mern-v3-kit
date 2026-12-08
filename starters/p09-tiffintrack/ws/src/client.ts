// The course's socket client. It uses only the global WebSocket (no packages,
// no Node imports), so the same file runs in Node (ws/src/watch.ts) and in a
// browser (your web app imports it in task 18).

/** What onStatus receives: connected, or waiting inMs before the next try. */
export type LiveStatus =
  { state: "open" } | { state: "reconnecting"; inMs: number };

/**
 * Connect to url and pass every message (parsed from JSON) to onMessage.
 * Return stop(), which closes the socket and cancels a planned retry.
 * TODO(task 10): write it.
 * - After a close, try again after 1 s, doubling up to 30 s, plus up to 0.5 s
 *   of random jitter; reset to 1 s on open. Call onStatus each time.
 *   A close with code 1008 (a path the server refuses) is final: no retry.
 * - Drop a message with type "point" whose seq is not above the last seq of
 *   that rider_id; pass every other message on.
 */
export function connectLive(
  url: string,
  onMessage: (message: unknown) => void,
  onStatus: (status: LiveStatus) => void,
): () => void {
  throw new Error("TODO(task 10): write connectLive");
}
