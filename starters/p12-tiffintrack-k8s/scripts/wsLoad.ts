// WebSocket load for the autoscaler (task 22): node scripts/wsLoad.ts --seconds 240
// Many viewers at once, each opening the live feed through the Ingress, waiting and closing.

import { parseArgs } from "node:util";

const URL = "ws://localhost:8080/ws/riders";
const LOOPS = 200;

const { values } = parseArgs({
  options: { seconds: { type: "string", default: "240" } },
});
const until = Date.now() + Number(values.seconds) * 1000;

/**
 * One viewer: until `until`, open Node's built-in WebSocket to URL, wait 5 s, close it,
 * and open the next. Count the connections opened.
 * TODO(task 22): write it.
 */
export async function viewer(until: number): Promise<number> {
  throw new Error("TODO(task 22): write viewer");
}

// TODO(task 22): run LOOPS viewers at once (Promise.all) and print the connections opened.
console.log(
  `TODO(task 22): ${LOOPS} viewers on ${URL} until ${new Date(until).toISOString()}`,
);
