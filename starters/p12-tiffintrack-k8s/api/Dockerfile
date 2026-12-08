# The TiffinTrack API image (task 9), like your P7 one. Build it from tiffintrack/:
#   docker build -f api/Dockerfile -t tiffintrack-api:0.1.0 .
# The watcher Deployment runs this same image with WATCH_CHANGES=true.
FROM node:26-alpine
WORKDIR /app
# Install the locked packages first, so a code change does not repeat the install.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY api ./api
USER node
EXPOSE 3000
# TODO(task 25): load the telemetry first:
#   CMD ["node", "--import", "./api/src/telemetry.ts", "api/src/server.ts"]
CMD ["node", "api/src/server.ts"]
