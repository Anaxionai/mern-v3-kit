# The worker's image (task 12): Node with ffmpeg. compose.yaml builds it from reelpipe/.
FROM node:26-alpine
RUN apk add --no-cache ffmpeg
WORKDIR /app
# Install the locked packages first, so a code change does not repeat the install.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
# The worker imports the API's status and storage code.
COPY api/src ./api/src
COPY worker/src ./worker/src
USER node
CMD ["node", "worker/src/worker.ts"]
