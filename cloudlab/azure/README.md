# Azure Storage on your laptop: Azurite

Azurite is Microsoft's emulator for Azure Storage. It runs Blob storage (files, like S3), Queue storage (messages, like SQS) and Table storage. Run every command in Git Bash.

```bash
cd ~/mern-v3-kit/cloudlab
docker compose --profile azure up -d --wait
```

Blob storage answers on port 10000, Queue storage on 10001 and Table storage on 10002. The container is `jslab-azurite-1`.

## The connection string

A connection string is one line of text with the account name, the key and the addresses. The Azure SDK reads it to find your storage. Azurite uses a fixed development account:

```text
DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;QueueEndpoint=http://127.0.0.1:10001/devstoreaccount1;TableEndpoint=http://127.0.0.1:10002/devstoreaccount1;
```

This key is public and the same on every laptop (Microsoft publishes it). It works only with Azurite, never with real Azure.

In your app, put the long form in `.env` as `AZURE_STORAGE_CONNECTION_STRING`, and a placeholder in `.env.example`.

## A container and a queue from Node.js

Make a practice project and install the two packages (the kit's `VERSIONS.md` has the tested versions):

```bash
mkdir -p ~/mern/azure-practice && cd ~/mern/azure-practice
npm init -y
npm pkg set type=module
npm install @azure/storage-blob @azure/storage-queue
```

A container in Blob storage is like a bucket in S3. Save this as `azure-demo.mjs`:

```js
import { BlobServiceClient, generateBlobSASQueryParameters, BlobSASPermissions, StorageSharedKeyCredential } from '@azure/storage-blob';
import { QueueClient } from '@azure/storage-queue';

const CONNECTION_STRING =
  process.env.AZURE_STORAGE_CONNECTION_STRING ??
  'DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;' +
    'AccountKey=Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==;' +
    'BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;' +
    'QueueEndpoint=http://127.0.0.1:10001/devstoreaccount1;' +
    'TableEndpoint=http://127.0.0.1:10002/devstoreaccount1;';

// Blob storage: make a container, upload a file, list it and read it back.
const blobService = BlobServiceClient.fromConnectionString(CONNECTION_STRING);
const container = blobService.getContainerClient('mern-lab');
await container.createIfNotExists();
const text = 'hello from Pune';
await container.getBlockBlobClient('hello.txt').upload(text, Buffer.byteLength(text), {
  blobHTTPHeaders: { blobContentType: 'text/plain' },
});
const names = [];
for await (const blob of container.listBlobsFlat()) names.push(blob.name);
console.log('blobs:', names);
const downloaded = await container.getBlobClient('hello.txt').downloadToBuffer();
console.log('content:', downloaded.toString());

// Queue storage: make a queue, send a message, receive it and delete it.
const queue = new QueueClient(CONNECTION_STRING, 'mern-lab-queue');
await queue.createIfNotExists();
await queue.sendMessage('booking 42 confirmed');
const { receivedMessageItems } = await queue.receiveMessages({ numberOfMessages: 5 });
for (const message of receivedMessageItems) {
  console.log('received:', message.messageText);
  await queue.deleteMessage(message.messageId, message.popReceipt);
}

// An upload link (SAS URL): allows creating and writing one blob for 10 minutes.
const credential = blobService.credential; // the account key, read from the connection string
if (!(credential instanceof StorageSharedKeyCredential)) throw new Error('expected an account key');
const blobName = 'uploads/ticket.txt';
const sas = generateBlobSASQueryParameters(
  {
    containerName: 'mern-lab',
    blobName,
    permissions: BlobSASPermissions.parse('cw'), // c = create, w = write
    expiresOn: new Date(Date.now() + 10 * 60 * 1000),
  },
  credential,
).toString();
const sasUrl = `${container.getBlobClient(blobName).url}?${sas}`;
const put = await fetch(sasUrl, { method: 'PUT', headers: { 'x-ms-blob-type': 'BlockBlob' }, body: 'ticket 42' });
console.log('upload with the SAS URL:', put.status);
```

Run it:

```bash
node azure-demo.mjs
```

You see:

```text
blobs: [ 'hello.txt' ]
content: hello from Pune
received: booking 42 confirmed
upload with the SAS URL: 201
```

`createIfNotExists()` makes a second run work: the container and the queue are there from the first run.

## The upload link (SAS URL)

A SAS URL (shared access signature) is Azure's version of an S3 presigned URL: a link that allows one action on one blob until it expires. Azurite checks its signature, as Azure does. A browser or `curl` uploads with it; Azure needs the `x-ms-blob-type` header:

```bash
curl -X PUT -H "x-ms-blob-type: BlockBlob" --data-binary @hello.txt "PASTE-THE-SAS-URL-HERE"
```

It answers `201 Created`. Without a SAS or a key, Azurite answers `403`, as Azure does.

A web page (your web app's origin, such as `localhost:5173` or `localhost:4200`) that uploads straight to Azurite also needs a CORS rule on the Blob service, set once from Node with `blobService.setProperties({ cors: [...] })`.

## From inside a container

A container cannot reach `127.0.0.1:10000` on your laptop. In the connection string, change each `127.0.0.1` to `host.docker.internal`, and add `extra_hosts: ["host.docker.internal:host-gateway"]` to the service in your `compose.yaml`.

## Troubleshooting

- **`connect ECONNREFUSED 127.0.0.1:10000`**: Azurite is not running. Run `docker compose --profile azure ps` in the cloud lab folder and check that `jslab-azurite-1` is `(healthy)`.
- **`The API version ... is not supported by Azurite`**: the cloud lab starts Azurite with `--skipApiVersionCheck`, which accepts newer SDKs. If you run Azurite another way, add that flag.
- **`ContainerAlreadyExists`** or **`QueueAlreadyExists`**: it exists from an earlier run. Use `createIfNotExists()`.
- **`AuthenticationFailed`** with a SAS URL: the URL changed after it was made, or it expired. Make a new one.
