# The TiffinTrack web image (task 10): nginx serves the built page at /.
# The page imports ../../ws/src/client.ts, which lies outside web/, so build from
# tiffintrack/ (the build context is ".", not "web"):
#   docker build -f web/Dockerfile -t tiffintrack-web:0.1.0 .
# web/Dockerfile.dockerignore then decides what Docker may copy (only web/ and the client).

# Build stage: install the locked packages and build the page into web/dist/.
FROM node:26-alpine AS build
WORKDIR /app/web
COPY web/package.json web/package-lock.json ./
RUN npm ci
COPY web ./
# The same relative path as on your laptop: /app/web/src -> /app/ws/src/client.ts
COPY ws/src/client.ts /app/ws/src/client.ts
RUN npm run build

# Final stage: nginx (the tag in the kit's VERSIONS.md) with the built files only.
FROM nginx:1.30.8-alpine
COPY --from=build /app/web/dist /usr/share/nginx/html
EXPOSE 80
