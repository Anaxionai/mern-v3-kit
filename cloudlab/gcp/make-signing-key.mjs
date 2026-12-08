// Make a throwaway signing key for V4 signed URLs on fake-gcs-server.
//
// The Google Cloud Storage client can only sign a URL with a service account key.
// The emulator does not check signatures, so a key made on your laptop is enough.
// This key is fake. It works only with the emulator. Never commit it.
//
// Run it from this folder in Git Bash (no npm packages needed):
//     node make-signing-key.mjs
//
// It writes .signing-key.json next to this script and prints its full path.
// The kit's .gitignore keeps that file out of Git; add the same line to your project's .gitignore
// if you copy the key there.

import { generateKeyPairSync } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const keyFile = join(import.meta.dirname, '.signing-key.json');

const { privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicExponent: 65537,
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  publicKeyEncoding: { type: 'spki', format: 'pem' },
});

const keyInfo = {
  type: 'service_account',
  project_id: 'mern-local',
  private_key_id: 'made-on-this-laptop-for-the-emulator-only',
  private_key: privateKey,
  client_email: 'local-signer@mern-local.iam.gserviceaccount.com',
  client_id: '000000000000000000000',
  token_uri: 'https://oauth2.googleapis.com/token',
};

writeFileSync(keyFile, JSON.stringify(keyInfo, null, 2) + '\n', { encoding: 'utf8', mode: 0o600 });
console.log(`Wrote ${keyFile.replaceAll('\\', '/')}`);
console.log('Use this path for GCS_SIGNING_KEY_FILE in your .env. Never commit the file.');
