// The WebSocket server: npm run ws. It never opens MongoDB. Rider points and
// order status changes reach it through Redis pub/sub, and order snapshots
// come from the API.

import type { IncomingMessage } from "node:http";
import type { WebSocket } from "ws";

const WS_PORT = Number(process.env.WS_PORT ?? 3001);
const HEARTBEAT_MS = Number(process.env.HEARTBEAT_MS ?? 30000);
const REDIS_URL = process.env.REDIS_URL ?? "redis://localhost:6379";
const API_URL = process.env.API_URL ?? "http://localhost:3000";
/** A socket with more than this many bytes waiting is skipped, not sent to. */
const MAX_BUFFERED = 1_000_000;

/**
 * Send one message to each socket, skipping (and counting) a socket whose
 * bufferedAmount is over MAX_BUFFERED: a newer position follows anyway.
 * TODO(task 9): write it.
 */
export function sendTo(sockets: Iterable<WebSocket>, message: string): void {
  throw new Error("TODO(task 9): write sendTo");
}

/**
 * A new connection. Read the path with new URL(req.url, "http://localhost").
 * TODO(task 9): /ws/riders: keep the socket in a Set (removed on close);
 *   any other path is closed with code 1008.
 * TODO(task 10): add the socket to the set first, then send it every value of
 *   hvals("riders:latest").
 * TODO(task 11): /ws/orders/:id: add the socket to that order's set, then send
 *   { type: "snapshot", order } with the order from GET <API_URL>/orders/:id.
 */
export async function onConnection(
  socket: WebSocket,
  req: IncomingMessage,
): Promise<void> {
  throw new Error("TODO(task 9): write onConnection");
}

/**
 * Every HEARTBEAT_MS: terminate the sockets that did not answer the last ping,
 * ping the rest, and log `heartbeat: <n> alive, <n> terminated, <n> skipped`.
 * TODO(task 9): write it with a Map<WebSocket, boolean> set to true on "pong".
 */
export function heartbeat(): void {
  throw new Error("TODO(task 9): write heartbeat");
}

/**
 * Start everything once: one Redis connection that calls psubscribe("rider:*")
 * (and "order:*" from task 11) and forwards each "pmessage" with sendTo, a
 * second one for other commands (a subscriber connection only subscribes), a
 * WebSocketServer on WS_PORT that calls onConnection, and setInterval(heartbeat, HEARTBEAT_MS).
 * TODO(task 9): write it.
 */
async function start(): Promise<void> {
  throw new Error(
    `TODO(task 9): start the WebSocket server on ${WS_PORT} (Redis ${REDIS_URL}, API ${API_URL}, ` +
      `heartbeat ${HEARTBEAT_MS} ms, limit ${MAX_BUFFERED} bytes)`,
  );
}

await start();
