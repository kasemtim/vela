FROM node:22-bookworm-slim AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-workspace.yaml .nvmrc ./
COPY apps/worker-render/package.json apps/worker-render/
COPY packages/renderer-adapter/package.json packages/renderer-adapter/
RUN pnpm install --filter @vela/worker-render... --no-frozen-lockfile

FROM deps AS runtime
COPY packages/renderer-adapter packages/renderer-adapter
COPY apps/worker-render apps/worker-render
ENV NODE_ENV=production
WORKDIR /app/apps/worker-render
CMD ["pnpm", "start"]
