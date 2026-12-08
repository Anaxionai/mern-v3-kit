// Pub/Sub on the emulator (PUBSUB_EMULATOR_HOST, GCP_PROJECT): send publishes { json } to reelpipe-jobs; receive pulls one message from reelpipe-jobs-sub with new v1.SubscriberClient(pubsub.options); attempt is deliveryAttempt; delete acknowledges; retryLater calls modifyAckDeadline.

import type { Job, JobQueue } from "./index.ts";

export class PubSubQueue implements JobQueue {
  // TODO(task 25): make the client once, as a field.

  async send(videoId: string, key: string): Promise<void> {
    throw new Error("TODO(task 25): write PubSubQueue.send");
  }

  async receive(waitS: number, signal?: AbortSignal): Promise<Job | null> {
    throw new Error("TODO(task 25): write PubSubQueue.receive");
  }

  async delete(job: Job): Promise<void> {
    throw new Error("TODO(task 25): write PubSubQueue.delete");
  }

  async retryLater(job: Job, delayS: number): Promise<void> {
    throw new Error("TODO(task 25): write PubSubQueue.retryLater");
  }
}
