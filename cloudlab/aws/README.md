# AWS on your laptop: Floci

Floci is a free AWS emulator (a program that imitates AWS). It answers AWS API calls at `http://localhost:4566`, so the AWS CLI, the AWS SDK for JavaScript (v3) and OpenTofu work against it. Nothing costs money, and nothing reaches the real AWS.

Floci runs S3, SQS, Lambda, IAM, STS and Budgets, and more. Its fake account ID is `000000000000`.

Run every command in Git Bash. Work in a folder of your own, for example `~/mern/floci-practice`, not inside the kit.

## 1. Start Floci

```bash
cd ~/mern-v3-kit/cloudlab
docker compose --profile aws up -d --wait
curl -s http://localhost:4566/_floci/health
```

The last command prints JSON that starts with `{"version":"2.5.0"` and lists the services that are `running`.

The `aws` profile mounts the Docker socket (`/var/run/docker.sock`), which lets Floci start Docker containers. Floci needs it for Lambda: it runs each function in its own container. With Docker Desktop on Windows, this works as written in `docker-compose.yml`.

Floci keeps buckets, queues, functions and budgets when you stop it with `down`. `docker compose --profile aws down -v` deletes them all.

## 2. Install the AWS CLI v2

In PowerShell or Git Bash:

```bash
winget install -e --id Amazon.AWSCLI
```

Close VS Code and open it again, so Git Bash finds the new `aws` command. Then check:

```bash
aws --version
```

It prints `aws-cli/2.` followed by the version. Use 2.32 or later (the kit's `VERSIONS.md` has the course version).

## 3. Make the `floci` profile

A profile (a named set of settings) keeps Floci's fake keys apart from a real AWS account. Run:

```bash
aws configure --profile floci
```

Answer the four questions like this:

```text
AWS Access Key ID [None]: test
AWS Secret Access Key [None]: test
Default region name [None]: ap-south-1
Default output format [None]: json
```

Then add Floci's address to the profile. **Every course command passes only `--profile floci`**, so this line is what sends them to Floci:

```bash
aws configure set endpoint_url http://localhost:4566 --profile floci
```

Check the result with `cat ~/.aws/config`. It must contain:

```ini
[profile floci]
region = ap-south-1
output = json
endpoint_url = http://localhost:4566
```

The keys are in `~/.aws/credentials`, under `[floci]`. They are fake, so they are safe on your laptop. Never put real AWS keys in this profile.

Check that you reach Floci:

```bash
aws sts get-caller-identity --profile floci
```

The `Account` is `000000000000`. If you see any other 12-digit number, you reached a real AWS account: stop and check your profile.

### Three ways to send a command to Floci

| Way | Example | When to use it |
|---|---|---|
| `--profile floci` on each command | `aws s3 ls --profile floci` | the examples in this file and in your briefs |
| `AWS_PROFILE` for the whole terminal | `export AWS_PROFILE=floci`, then `aws s3 ls` | a long session of commands |
| Environment variables | see below | your app's `.env` |

The environment variable way:

```bash
export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_REGION=ap-south-1
export AWS_ENDPOINT_URL=http://localhost:4566
```

`AWS_ENDPOINT_URL` alone is not enough: a client also needs keys and a region. The AWS CLI and the AWS SDK for JavaScript v3 both read these four variables. An `export` lasts until you close that terminal; in your app, put them in `.env` (with placeholders in `.env.example`).

You can also give the address on one command: `aws --endpoint-url http://localhost:4566 --profile floci s3 ls`.

## 4. A bucket (S3)

```bash
aws s3 mb s3://mern-lab-bucket --profile floci
echo "hello from Pune" > hello.txt
aws s3 cp hello.txt s3://mern-lab-bucket/hello.txt --profile floci
aws s3 ls s3://mern-lab-bucket/ --profile floci
```

The last command lists `hello.txt` with its size, 16 bytes. After you make a Lambda function, `aws s3 ls` also shows a bucket named `awslambda-ap-south-1-tasks`. Floci keeps function code there. Leave it alone.

## 5. A queue (SQS)

```bash
aws sqs create-queue --queue-name mern-lab-queue --profile floci
```

It prints the queue's address, its `QueueUrl`: `http://localhost:4566/000000000000/mern-lab-queue`. Keep it in a variable, then send and receive a message:

```bash
QUEUE_URL=$(aws sqs get-queue-url --queue-name mern-lab-queue --profile floci --query QueueUrl --output text)
aws sqs send-message --queue-url "$QUEUE_URL" --message-body "booking 42 confirmed" --profile floci
aws sqs receive-message --queue-url "$QUEUE_URL" --wait-time-seconds 2 --profile floci
```

Find your text in `Body`. A received message stays in the queue until you delete it with its `ReceiptHandle`:

```bash
aws sqs delete-message --queue-url "$QUEUE_URL" --receipt-handle "PASTE-THE-ReceiptHandle-HERE" --profile floci
```

If you do not delete it, the message comes back after the visibility timeout (30 seconds by default).

## 6. The same from Node.js: AWS SDK v3

Make a practice project and install the three SDK packages (the kit's `VERSIONS.md` has the tested version):

```bash
mkdir -p ~/mern/aws-sdk-practice && cd ~/mern/aws-sdk-practice
npm init -y
npm pkg set type=module
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner @aws-sdk/client-sqs
```

Save this as `aws-demo.mjs`. It makes a bucket and an object, two presigned URLs (links that allow one action on one object until they expire) and a queue:

```js
import { S3Client, CreateBucketCommand, PutObjectCommand, GetObjectCommand, ListObjectsV2Command } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { SQSClient, CreateQueueCommand, SendMessageCommand, ReceiveMessageCommand, DeleteMessageCommand } from '@aws-sdk/client-sqs';

const settings = {
  region: process.env.AWS_REGION ?? 'ap-south-1',
  endpoint: process.env.AWS_ENDPOINT_URL ?? 'http://localhost:4566', // Floci. Leave this out for real AWS.
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? 'test',             // Floci's fake keys. In your app, read
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? 'test',     // them from environment variables only.
  },
};
const s3 = new S3Client({
  ...settings,
  forcePathStyle: true, // path-style: http://localhost:4566/<bucket>/<key>
  requestChecksumCalculation: 'WHEN_REQUIRED', // keeps presigned upload URLs valid on real S3 (see below)
});
const sqs = new SQSClient(settings);

const Bucket = 'mern-lab-bucket';
try {
  await s3.send(new CreateBucketCommand({ Bucket }));
} catch (err) {
  if (err.name !== 'BucketAlreadyOwnedByYou') throw err; // made by an earlier run
}
await s3.send(new PutObjectCommand({ Bucket, Key: 'hello.txt', Body: 'hello from Pune', ContentType: 'text/plain' }));
const listed = await s3.send(new ListObjectsV2Command({ Bucket }));
console.log('objects:', listed.Contents.map((o) => o.Key));
const got = await s3.send(new GetObjectCommand({ Bucket, Key: 'hello.txt' }));
console.log('content:', await got.Body.transformToString());

// Presigned URLs: a link that allows one action on one object for 10 minutes.
const uploadUrl = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key: 'uploads/ticket.txt' }), { expiresIn: 600 });
const downloadUrl = await getSignedUrl(s3, new GetObjectCommand({ Bucket, Key: 'uploads/ticket.txt' }), { expiresIn: 600 });
const put = await fetch(uploadUrl, { method: 'PUT', body: 'ticket 42' });
console.log('upload with the link:', put.status);
console.log('download with the link:', await (await fetch(downloadUrl)).text());

// SQS: make a queue, send a message, receive it and delete it.
const { QueueUrl } = await sqs.send(new CreateQueueCommand({ QueueName: 'mern-lab-queue' }));
await sqs.send(new SendMessageCommand({ QueueUrl, MessageBody: 'booking 42 confirmed' }));
const { Messages = [] } = await sqs.send(new ReceiveMessageCommand({ QueueUrl, MaxNumberOfMessages: 5, WaitTimeSeconds: 2 }));
for (const message of Messages) {
  console.log('received:', message.Body);
  await sqs.send(new DeleteMessageCommand({ QueueUrl, ReceiptHandle: message.ReceiptHandle }));
}
```

Run it:

```bash
node aws-demo.mjs
```

You see:

```text
objects: [ 'hello.txt' ]
content: hello from Pune
upload with the link: 200
download with the link: ticket 42
received: booking 42 confirmed
```

- **`forcePathStyle: true`** puts the bucket in the path (`localhost:4566/mern-lab-bucket/...`). Without it, the SDK puts the bucket in the host name (`mern-lab-bucket.localhost:4566`). That happens to work on Windows, but inside a container `mern-lab-bucket.host.docker.internal` has no address, so keep `forcePathStyle: true` for Floci everywhere. Leave it out for real AWS.
- If you add `ContentType` to a presigned `PutObjectCommand`, the upload must send the same `Content-Type` header.
- **`requestChecksumCalculation: 'WHEN_REQUIRED'`** matters for presigned upload (PUT) URLs. By default, AWS SDK v3 adds a checksum to every upload it can. A presigned URL is made before any file exists, so without this setting the SDK signs a CRC32 checksum of an *empty* body into the link: the URL contains `x-amz-checksum-crc32=AAAAAA==` and `x-amz-sdk-checksum-algorithm=CRC32`. Floci ignores those parameters, so the upload works on your laptop. Real S3 checks them, sees that your file's checksum is not the empty body's, and rejects the upload with a 400 error. With `'WHEN_REQUIRED'` the SDK adds a checksum only where S3 demands one, and the link has no checksum parameters. Set it on every `S3Client` that makes presigned URLs. Check a link with `console.log(uploadUrl)`: it must not contain `x-amz-checksum`.
- When a link has expired, Floci answers `403` with `Request has expired.`, as AWS does. Floci does not check the signature itself; real AWS does, so test a signature mistake on real AWS only.

## 7. A Lambda function in Node.js

Save this as `index.mjs`:

```js
export const handler = async (event) => {
  const city = event.city ?? 'Pune';
  return { message: `Hello from Lambda in ${city}!` };
};
```

Save this as `trust-policy.json`. It lets the Lambda service use the role:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {"Service": "lambda.amazonaws.com"},
      "Action": "sts:AssumeRole"
    }
  ]
}
```

Save this as `event.json`:

```json
{"city": "Mumbai"}
```

Zip the code. Git Bash has no `zip` command, but Windows' own `tar` makes zip files (`-a` picks the format from the `.zip` name). Then make the role and the function:

```bash
/c/Windows/System32/tar.exe -a -c -f function.zip index.mjs
aws iam create-role --role-name mern-lambda-role --assume-role-policy-document file://trust-policy.json --profile floci
aws lambda create-function --function-name mern-hello --runtime nodejs24.x --handler index.handler --role arn:aws:iam::000000000000:role/mern-lambda-role --zip-file fileb://function.zip --profile floci
aws lambda wait function-active-v2 --function-name mern-hello --profile floci
```

Call it and read the answer:

```bash
aws lambda invoke --function-name mern-hello --cli-binary-format raw-in-base64-out --payload file://event.json response.json --profile floci
cat response.json
```

`response.json` contains `{"message":"Hello from Lambda in Mumbai!"}`.

- `--handler index.handler` means: the file `index.mjs`, the exported function `handler`. The `.mjs` ending makes Lambda load the file as an ES module.
- The first call downloads the Node.js Lambda image (612 MB on disk). It can take a few minutes. Later calls take 1 to 2 seconds.
- While a function runs, `docker ps` shows a container named `floci-aws-mern-hello-...`. Floci removes idle ones after 2 minutes.
- Floci gives every function the variable `AWS_ENDPOINT_URL`. An SDK client made inside your function reaches Floci with no extra settings.

## 8. Clean up

```bash
aws lambda delete-function --function-name mern-hello --profile floci
aws iam delete-role --role-name mern-lambda-role --profile floci
aws sqs delete-queue --queue-url "$QUEUE_URL" --profile floci
aws s3 rb s3://mern-lab-bucket --force --profile floci
```

To delete everything in Floci at once: `docker compose --profile aws down -v` in the cloud lab folder.

## From inside a container

A container cannot reach `localhost:4566` on your laptop. Give it `AWS_ENDPOINT_URL=http://host.docker.internal:4566` and `extra_hosts: ["host.docker.internal:host-gateway"]` in your `compose.yaml`.

**SQS from a container needs one more setting.** Floci's `QueueUrl` always says `localhost:4566`, and the SQS client sends each call to the host in the `QueueUrl`, not to your endpoint. Inside a container that fails (`ECONNREFUSED`). Turn it off:

```js
const sqs = new SQSClient({ ...settings, useQueueUrlAsEndpoint: false });
```

On the laptop it makes no difference, so a worker can always set it.

## Troubleshooting

- **`Could not connect to the endpoint URL`**: Floci is not running. Start it with `docker compose --profile aws up -d --wait` in the cloud lab folder.
- **`Unable to locate credentials`** (CLI) or **`Could not load credentials from any providers`** (Node): the command has no keys. Add `--profile floci`, or set the four variables above.
- **`InvalidClientTokenId`** or any error that names a real account: the command missed Floci's address and went to the real AWS. Check `cat ~/.aws/config`: the `floci` profile must have the `endpoint_url` line.
- **`getaddrinfo ENOTFOUND mern-lab-bucket.host.docker.internal`** (in a container): the S3 client has no `forcePathStyle: true`.
- **A presigned upload works on Floci but real S3 answers 400 about a checksum**: the link carries `x-amz-checksum-crc32`. Add `requestChecksumCalculation: 'WHEN_REQUIRED'` to the `S3Client` that makes the link (see section 6).
- **`QueueUrl=... differs from SQSClient resolved endpoint`** then `ECONNREFUSED`, in a container: add `useQueueUrlAsEndpoint: false` (see above).
- **A Docker error when you create or call a function**: Floci cannot reach the Docker socket. Check that Docker Desktop runs, then restart Floci with `docker compose --profile aws down` and `docker compose --profile aws up -d --wait`.
- **The first `invoke` times out**: the Lambda image is still downloading. Wait 2 minutes and call it again.
- **`aws: command not found`**: close VS Code and open it again after the install, or reinstall with `winget`.
