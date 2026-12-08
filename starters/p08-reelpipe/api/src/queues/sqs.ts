// Amazon SQS on Floci: every SQS call moves here (QUEUE_URL, useQueueUrlAsEndpoint: false). receive: WaitTimeSeconds waitS, one message, ApproximateReceiveCount as attempt, the abort signal passed to send(); null when nothing came.

import type { Job, JobQueue } from "./index.ts";

export class SqsQueue implements JobQueue {
  // TODO(task 23): make the client once, as a field.

  async send(videoId: string, key: string): Promise<void> {
    throw new Error("TODO(task 23): write SqsQueue.send");
  }

  async receive(waitS: number, signal?: AbortSignal): Promise<Job | null> {
    throw new Error("TODO(task 23): write SqsQueue.receive");
  }

  async delete(job: Job): Promise<void> {
    throw new Error("TODO(task 23): write SqsQueue.delete");
  }

  async retryLater(job: Job, delayS: number): Promise<void> {
    throw new Error("TODO(task 23): write SqsQueue.retryLater");
  }
}
