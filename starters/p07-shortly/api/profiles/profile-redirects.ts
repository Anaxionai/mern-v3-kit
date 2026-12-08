// The CPU profile script (task 24). Run it in api/, with the lab's core profile up:
//   node --cpu-prof --cpu-prof-dir=profiles profiles/profile-redirects.ts
// Node writes profiles/CPU....cpuprofile only when the process ends by itself, so
// the script must close everything it opens.

// TODO(task 24): connect to MongoDB (connectDb), then upsert the link prof001
//   (Link.updateOne with { upsert: true }).
// TODO(task 24): const server = app.listen(0), read its port from server.address(), then
//   fetch http://localhost:<port>/prof001 200 times, one after another, with
//   { redirect: "manual" }, so fetch never follows the redirect.
// TODO(task 24): close everything: server.close(), await clicksQueue.close(),
//   disconnect() on redis (cache.ts) and on queueConnection (queue.ts), and disconnectDb().

export {};
