# Google Cloud on your laptop: fake-gcs-server and the Pub/Sub emulator

The `gcp` profile starts two emulators:

- fake-gcs-server, which imitates Cloud Storage (buckets and files) at `http://localhost:4443` (container `jslab-gcs-1`);
- the Pub/Sub emulator from Google, which imitates Pub/Sub (topics and subscriptions) at `localhost:8085` (container `jslab-pubsub-1`).

Run every command in Git Bash.

```bash
cd ~/mern-v3-kit/cloudlab
docker compose --profile gcp up -d --wait
curl -s http://localhost:8085
curl -s http://localhost:4443/storage/v1/b
```

The third command prints `Ok`, and the last prints `{"kind":"storage#buckets"}` (no buckets yet). Neither emulator checks credentials, and nothing reaches the real Google Cloud.

## The settings

| Variable | Value | Read by |
|---|---|---|
| `STORAGE_EMULATOR_HOST` | `http://localhost:4443` | your own code, which passes it to the client as `apiEndpoint` (see below) |
| `PUBSUB_EMULATOR_HOST` | `localhost:8085` | `@google-cloud/pubsub`: with it set, every call goes to the emulator, with no credentials |
| `GCS_SIGNING_KEY_FILE` | the path that `make-signing-key.mjs` prints | your own code, to sign upload URLs (see below) |

Put them in your app's `.env`. In a terminal, `export PUBSUB_EMULATOR_HOST=localhost:8085` sets one until you close that terminal.

## Cloud Storage from Node.js

Make a practice project and install the packages (the kit's `VERSIONS.md` has the tested versions):

```bash
mkdir -p ~/mern/gcp-practice && cd ~/mern/gcp-practice
npm init -y
npm pkg set type=module
npm install @google-cloud/storage google-auth-library @google-cloud/pubsub
```

Save this as `gcs-demo.mjs`. It gives the client the emulator's address (`apiEndpoint`) and an auth client that sends no credentials:

```js
import { Storage } from '@google-cloud/storage';
import { PassThroughClient } from 'google-auth-library';

const storage = new Storage({
  projectId: 'mern-local',                                            // any name works on the emulator
  apiEndpoint: process.env.STORAGE_EMULATOR_HOST ?? 'http://localhost:4443', // leave it out for real Google Cloud
  authClient: new PassThroughClient(),                                 // send no credentials: the emulator checks none
});

const bucket = storage.bucket('mern-lab-bucket');
const [exists] = await bucket.exists();
if (!exists) await bucket.create();                    // the bucket is there from an earlier run

await bucket.file('hello.txt').save('hello from Pune', { contentType: 'text/plain', resumable: false });
const [files] = await bucket.getFiles();
console.log('objects:', files.map((f) => f.name));
const [content] = await bucket.file('hello.txt').download();
console.log('content:', content.toString());
```

Run it:

```bash
node gcs-demo.mjs
```

It prints `objects: [ 'hello.txt' ]` and `content: hello from Pune`.

- Without `authClient: new PassThroughClient()`, `@google-cloud/storage` 9 looks for real Google credentials and fails with `Could not load the default credentials`.
- `resumable: false` sends a small file in one request. Large uploads (videos in P8) use the default resumable upload, which the emulator also supports.

## Signed upload URLs (V4)

A signed URL is Google's version of an S3 presigned URL. The client can only sign with a service account key, and the emulator has none. So you make a throwaway key on your laptop, with Node.js alone:

```bash
cd ~/mern-v3-kit/cloudlab/gcp
node make-signing-key.mjs
```

It writes `.signing-key.json` in that folder and prints its full path, such as `C:/Users/asha/mern-v3-kit/cloudlab/gcp/.signing-key.json`. The key is fake and works only with the emulator. The kit's `.gitignore` keeps the file out of Git; never commit it. Copy the printed path into your `.env` as `GCS_SIGNING_KEY_FILE`.

Sign a PUT URL for one file. Save this as `gcs-sign.mjs` in your practice folder:

```js
import { readFileSync } from 'node:fs';
import { Storage } from '@google-cloud/storage';

const key = JSON.parse(readFileSync(process.env.GCS_SIGNING_KEY_FILE, 'utf8'));
const signer = new Storage({
  projectId: 'mern-local',
  apiEndpoint: 'http://localhost:4443',                                            // the URL points at the emulator
  credentials: { client_email: key.client_email, private_key: key.private_key }, // the throwaway key signs it
});

const [uploadUrl] = await signer
  .bucket('mern-lab-bucket')
  .file('uploads/video-1.mp4')
  .getSignedUrl({
    version: 'v4',
    action: 'write',
    expires: Date.now() + 10 * 60 * 1000, // 10 minutes
    contentType: 'video/mp4',
  });
console.log(uploadUrl);
```

Run it with the key's path, then upload with the URL, sending the same `Content-Type` that you signed:

```bash
GCS_SIGNING_KEY_FILE="PASTE-THE-PRINTED-PATH" node gcs-sign.mjs
curl -X PUT -H "Content-Type: video/mp4" --data-binary @my-video.mp4 "PASTE-THE-URL-HERE"
```

`curl` gets `200`, and `curl -s http://localhost:4443/storage/v1/b/mern-lab-bucket/o` lists `uploads/video-1.mp4`.

- The script prints a warning that the `credentials` option is deprecated. It is harmless here. On real Google Cloud your app signs with its own service account instead of a key file.
- The URL starts with `http://localhost:4443/mern-lab-bucket/`. The emulator matches signed uploads only on the host `localhost:4443`; the cloud lab starts it with `-public-host localhost:4443` for this reason.
- The emulator does not check the signature, the expiry or the content type. Real Google Cloud does.
- The emulator answers browser CORS checks (`Access-Control-Allow-Origin: *`), so a web page on your web app's origin (such as `localhost:5173` or `localhost:4200`) can upload with the URL.

## Pub/Sub from Node.js

A topic receives messages. Each subscription on the topic gets its own copy of every message. Save this as `pubsub-demo.mjs`:

```js
import { PubSub } from '@google-cloud/pubsub';

process.env.PUBSUB_EMULATOR_HOST ??= 'localhost:8085'; // send every call to the emulator
const pubsub = new PubSub({ projectId: 'mern-local' });

const topic = pubsub.topic('mern-lab-topic');
const [topicExists] = await topic.exists();
if (!topicExists) await topic.create();          // the emulator forgets topics when it stops

const subscription = topic.subscription('mern-lab-sub');
const [subscriptionExists] = await subscription.exists();
if (!subscriptionExists) await subscription.create();

const messageId = await topic.publishMessage({ data: Buffer.from('booking 42 confirmed'), attributes: { city: 'Pune' } });
console.log('published message id:', messageId);

// Listen for one message, acknowledge it, then stop listening.
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('no message within 10 seconds')), 10_000);
  subscription.on('error', reject);
  subscription.on('message', (message) => {
    console.log('received:', message.data.toString(), message.attributes);
    message.ack(); // an acknowledged message is not delivered again
    clearTimeout(timer);
    resolve();
  });
});
await subscription.close();
await pubsub.close();
```

Run it:

```bash
node pubsub-demo.mjs
```

It prints the message ID, then `received: booking 42 confirmed { city: 'Pune' }`. Closing the subscription can take a few seconds.

The emulator keeps nothing when it stops. After each start, create your topics and subscriptions again, for example with a `setup.ts` script in your project, as above.

## From inside a container

A container cannot reach `localhost` on your laptop. Use `http://host.docker.internal:4443` for `STORAGE_EMULATOR_HOST` and `host.docker.internal:8085` for `PUBSUB_EMULATOR_HOST`. Add `extra_hosts: ["host.docker.internal:host-gateway"]` to the service in your `compose.yaml`. Signed URLs for a browser must still be made with `apiEndpoint: 'http://localhost:4443'`, because the browser runs on your laptop.

## Troubleshooting

- **`Could not load the default credentials`** from Cloud Storage: the client looked for real Google credentials. Pass `authClient: new PassThroughClient()` and `apiEndpoint`, as above.
- **Pub/Sub fails with `Could not load the default credentials`**: `PUBSUB_EMULATOR_HOST` is not set in that process, so the client looked for the real Google Cloud.
- **`NOT_FOUND` for a topic or subscription**: the emulator restarted and forgot it. Create it again.
- **A signed `PUT` returns 404**: the URL host is not `localhost:4443`. Make the URL with `apiEndpoint: 'http://localhost:4443'`.
- **`ENOENT` for the key file**: run `node make-signing-key.mjs` again, and copy the path it prints into `GCS_SIGNING_KEY_FILE`.
