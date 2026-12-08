# ReelPipe web app: the Guided starter's React part (P8, tasks 10 and 13)

`web/` is a Vite React TypeScript app, made with
`npm create vite@latest web -- --template react-ts --no-interactive`, with
TanStack Query added. It came in with the rest of the starter in task 9; you
use it from task 10.

## What is included

- `package.json` and `package-lock.json`: React, `@tanstack/react-query`, and
  the template's TypeScript 7 and `oxlint`. Scripts `dev`, `build`, `lint`
  and `preview`.
- `src/api.ts` (`API`, the types `UploadTarget` and `CreatedUpload`,
  `createUpload`), `src/upload.ts` (`putWithProgress`), `src/UploadForm.tsx`
  and `src/VideoList.tsx`: stubs with comments.
- `src/main.tsx` wraps the app in a `QueryClientProvider` already (task 13,
  step 2), and `src/App.tsx` shows the form.

## Task 10

Step 1 is done: skip `npm create vite`. In `reelpipe/web/`:

```bash
npm install
npm run build   # passes: the stubs type-check
npm run dev     # http://localhost:5173
```

Write `createUpload`, `putWithProgress` and `UploadForm` (steps 3 to 8).

## Task 13

Step 2 (`npm install @tanstack/react-query` and the provider) is done. Write
the types and `listVideos` in `src/api.ts`, `VideoList`, and show it in
`App.tsx`; invalidate `['videos']` in `UploadForm.tsx`.

## Your TODOs

| Task | File | What you write |
| ---- | ---- | -------------- |
| 10 | `src/api.ts`, `src/upload.ts`, `src/UploadForm.tsx` | `createUpload`, `putWithProgress`, the form with its progress bar |
| 11 | `src/api.ts`, `src/UploadForm.tsx` | `completeUpload`, called after the PUT |
| 13 | `src/api.ts`, `src/VideoList.tsx`, `src/App.tsx`, `src/UploadForm.tsx` | the types, `listVideos`, the polling list, the invalidation |

From task 11 on, run `npm install` in `reelpipe/web/` too after each copy-forward.
