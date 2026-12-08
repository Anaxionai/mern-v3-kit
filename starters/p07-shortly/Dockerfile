# Shortly's image. One image runs the API (CMD) and, from task 22, the worker
# (Compose gives the worker its own command). Build it from shortly/:
#   docker build -t shortly-api .
#
# An outline: write each TODO with the steps of task 10, as in your practice Dockerfile (task 7).
# Node runs the TypeScript itself (type stripping), so there is no build step.

# ---- Stage 1: deps. Only the packages the app needs to run.
FROM node:26-alpine AS deps
WORKDIR /app
# TODO(task 10): copy api/package.json and api/package-lock.json, then install with
#   `npm ci --omit=dev`. Do this before you copy any code, so Docker can cache it.

# ---- Stage 2: the final image: node_modules from deps, then the code.
FROM node:26-alpine
WORKDIR /app
# TODO(task 10): set NODE_ENV to production; copy node_modules from the deps stage
#   (COPY --from=deps), then api/package.json and api/src (to ./src).
# TODO(task 10): switch to the user node (the image has it already) and expose port 3000.
# TODO(task 10): end with CMD ["node", "src/server.ts"]. P11 releases depend on this exact CMD.
