// One job on the queue per video. Deleted in task 23 (queues/sqs.ts takes it over).

/**
 * Send one SQS message whose body is JSON.stringify({ video_id, key }).
 * TODO(task 11): write it with SendMessageCommand on QUEUE_URL (from ./aws.ts).
 */
export async function sendJob(videoId: string, key: string): Promise<void> {
  throw new Error("TODO(task 11): write sendJob");
}
