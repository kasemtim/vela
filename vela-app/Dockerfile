# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-workspace.yaml .nvmrc ./
COPY apps/api/package.json apps/api/
COPY apps/worker/package.json apps/worker/
COPY apps/cli/package.json apps/cli/
COPY apps/console/package.json apps/console/
COPY packages/shared/package.json packages/shared/
COPY packages/renderer-adapter/package.json packages/renderer-adapter/
RUN pnpm install --no-frozen-lockfile

FROM deps AS runtime
COPY . .
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
WORKDIR /app
CMD ["pnpm", "--filter", "@vela/api", "start"]
