// Print what a WebSocket address sends: node ws/src/watch.ts ws://localhost:3001/ws/riders

const url = process.argv[2];
if (!url) {
  console.error("Usage: node ws/src/watch.ts <ws url>");
  process.exit(1);
}

// TODO(task 9): open Node's built-in WebSocket to url and print each message.
// TODO(task 10): use connectLive from ./client.ts instead, and print each status.
throw new Error(`TODO(task 9): watch ${url}`);
