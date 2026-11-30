FROM node:22-slim

# Install ffmpeg and ca-certificates using Debian apt (glibc standard)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package manifest only so npm resolves native platform binaries for the container
COPY package.json ./

# Install dependencies for the container platform
RUN npm install --no-audit --no-fund --legacy-peer-deps

# Copy application source code
COPY . .

# Build Vite frontend bundle
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npx", "tsx", "server.ts"]

