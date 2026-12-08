# TiffinTrack on Kubernetes: the add-on's web part (P12, task 10)

These files go into your own `tiffintrack/web/` with the rest of the add-on.

- `web/Dockerfile`: two stages, `node:26-alpine` builds the page, then nginx serves
  `dist/` at `/`. It builds from `tiffintrack/`, not from `web/`, because the page
  imports your socket client `../../ws/src/client.ts`:

  ```bash
  docker build -f web/Dockerfile -t tiffintrack-web:0.1.0 .
  k3d image import tiffintrack-web:0.1.0 -c mern
  ```

  Built from `web/` alone (`docker build ... web`), it stops at the first `COPY` with
  `"/web/package.json": not found`. If the client is not copied in, `npm run build`
  stops with `Cannot find module '../../ws/src/client.ts'`.
- `web/Dockerfile.dockerignore`: what that build may copy (only `web/` and the
  client). The brief builds from `tiffintrack/` with `-f web/Dockerfile`, so Docker reads
  this file and ignores every other `.dockerignore`. `web/.dockerignore` (with
  `node_modules`, `dist` and `.env`) is used only by a build from `web/` alone.

## Your change in your own file (task 10, step 1)

In `web/src/config.ts`, make the fallback the page's own address, so the socket goes
through the Ingress:

```ts
export const WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://' + location.host
```

For `npm run dev` on your laptop, put `VITE_WS_URL=ws://localhost:3001` in `web/.env`;
`web/Dockerfile.dockerignore` keeps that file out of the image.
