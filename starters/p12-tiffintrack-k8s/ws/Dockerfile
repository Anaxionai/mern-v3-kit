# The TiffinTrack WebSocket server image (task 9). Build it from tiffintrack/:
#   docker build -f ws/Dockerfile -t tiffintrack-ws:0.1.0 .
FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY ws ./ws
USER node
EXPOSE 3001
CMD ["node", "ws/src/server.ts"]
