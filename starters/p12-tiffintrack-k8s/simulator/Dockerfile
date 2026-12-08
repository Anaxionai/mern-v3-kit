# The rider simulator image (task 9). Build it from tiffintrack/:
#   docker build -f simulator/Dockerfile -t tiffintrack-sim:0.1.0 .
FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY simulator ./simulator
USER node
# ENTRYPOINT, not CMD: Kubernetes puts the Deployment's args (--riders 50 --seconds 86400)
# after the ENTRYPOINT, but args would replace a CMD completely.
ENTRYPOINT ["node", "simulator/sim.ts"]
