FROM node:22-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Copy prisma BEFORE installing
COPY prisma ./prisma

# Install only production dependencies
RUN pnpm install

# Copy source
COPY . .

# Generate Prisma client
RUN pnpm exec prisma generate

# Build TypeScript
RUN pnpm run build

# Expose API port
EXPOSE 3000

# Default command is the server
CMD ["node", "dist/index.js"]
