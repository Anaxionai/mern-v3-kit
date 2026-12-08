// The AWS clients (task 9; task 11 adds the queue). Deleted in task 23, when the
// adapters in storage/s3.ts and queues/sqs.ts take these calls over.
// Each option is explained in the kit's cloudlab/aws/README.md. The keys, the
// region and AWS_ENDPOINT_URL come from .env.

import { S3Client } from "@aws-sdk/client-s3";
import { SQSClient } from "@aws-sdk/client-sqs";

export const BUCKET = process.env.BUCKET ?? "reelpipe-uploads";
export const QUEUE_URL = process.env.QUEUE_URL ?? "";

// forcePathStyle: the bucket goes in the path, which Floci and containers need.
// requestChecksumCalculation: keeps presigned upload URLs valid on real S3.
export const s3 = new S3Client({
  forcePathStyle: true,
  requestChecksumCalculation: "WHEN_REQUIRED",
});

// useQueueUrlAsEndpoint: false sends SQS calls to AWS_ENDPOINT_URL, not to the
// localhost in Floci's queue URL (which, inside the worker's container, is the container).
export const sqs = new SQSClient({ useQueueUrlAsEndpoint: false });
