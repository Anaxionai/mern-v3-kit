// Google emulators set-up (task 25): node --env-file=.env gcp/setup.ts
// Safe to run again. The Pub/Sub emulator forgets everything when it stops: run it after each start.

// TODO(task 25): the bucket reelpipe-uploads (as the kit's cloudlab/gcp/README.md makes
//   its client); the topics reelpipe-jobs and reelpipe-jobs-dlq; the subscription
//   reelpipe-jobs-dlq-sub; and reelpipe-jobs-sub with ackDeadlineSeconds 60 and a
//   deadLetterPolicy to the DLQ topic with maxDeliveryAttempts 5.
console.log("TODO(task 25): make the bucket, the topics and the subscriptions");
