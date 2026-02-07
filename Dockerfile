FROM node:18-alpine

WORKDIR /app
COPY package*.json ./

# Install app dependencies + OpenTelemetry Auto-Instrumentation
RUN npm install express
RUN npm install @opentelemetry/api @opentelemetry/auto-instrumentations-node

COPY . .

# This flag tells Node to automatically load the OTel instrumentation
ENV NODE_OPTIONS="--require @opentelemetry/auto-instrumentations-node/register"

EXPOSE 3000
CMD ["node", "index.js"]
