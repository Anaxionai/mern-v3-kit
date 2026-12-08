#!/usr/bin/env bash
# Build, zip and deploy the upload trigger to Floci (task 21): bash lambda/deploy.sh
set -e
npm run build:lambda
# Git Bash has no zip: Windows' own tar makes one with -a.
(cd lambda/dist && /c/Windows/System32/tar.exe -a -c -f function.zip handler.mjs)
# TODO(task 21): create the role reelpipe-on-upload from lambda/trust-policy.json and
#   attach lambda/role-policy.json to it.
# TODO(task 21): aws lambda create-function --function-name reelpipe-on-upload
#   --runtime nodejs24.x --handler handler.handler, the zip, the role's ARN, and
#   --environment with BUCKET and QUEUE_URL; then wait until it is active.
