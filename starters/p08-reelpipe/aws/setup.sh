#!/usr/bin/env bash
# Make ReelPipe's bucket and queues on Floci: bash aws/setup.sh (with AWS_PROFILE=floci).
# Safe to run again: each command either makes something or finds it there already.
set -e

# The bucket (task 9).
aws s3api head-bucket --bucket reelpipe-uploads 2>/dev/null || aws s3 mb s3://reelpipe-uploads

# TODO(task 10): put-bucket-cors with aws/cors.json.
# TODO(task 11): create-queue reelpipe-jobs with a visibility timeout of 60 seconds.
# TODO(task 14): create-queue reelpipe-jobs-dlq, then set-queue-attributes on reelpipe-jobs
#   with file://aws/redrive.json.
