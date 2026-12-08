// The click worker (task 22). Compose runs it from the API's image with
//   command: ["node", "src/worker.ts"]
// and on your laptop: node --env-file-if-exists=.env src/worker.ts (in api/).

// TODO(task 22): connect to MongoDB (connectDb from db.ts), then start
//   new Worker("clicks", (job) => countClick(job.data), { connection }) (Worker from
//   "bullmq"), where connection is a new ioredis client on config.REDIS_URL with
//   maxRetriesPerRequest: null (a BullMQ worker needs it). Log each completed and failed job.

throw new Error("TODO(task 22): start the click worker");

export {};
