// The job queue behind one interface (task 23): SQS on Floci, or Pub/Sub (task 25).

/**
 * One received job. attempt counts deliveries (1 the first time); handle is what
 * delete and retryLater need (an SQS receipt handle or a Pub/Sub ack id).
 */
export type Job = {
  videoId: string;
  key: string;
  attempt: number;
  handle: string;
};

export interface JobQueue {
  /** Put one job on the queue. */
  send(videoId: string, key: string): Promise<void>;
  /** Wait up to waitS seconds for one job; null when none came. signal ends the wait early (task 22). */
  receive(waitS: number, signal?: AbortSignal): Promise<Job | null>;
  /** The job is done: remove it for good. */
  delete(job: Job): Promise<void>;
  /** Give the job back, to come again after delayS seconds (0 = at once). */
  retryLater(job: Job, delayS: number): Promise<void>;
}

/**
 * One shared queue for the process, from QUEUE: "sqs" (the default) gives an
 * SqsQueue (./sqs.ts), "pubsub" a PubSubQueue (./pubsub.ts); another name throws.
 * TODO(task 23): write it for sqs. TODO(task 25): pubsub.
 */
export function getQueue(): JobQueue {
  throw new Error("TODO(task 23): write getQueue");
}
