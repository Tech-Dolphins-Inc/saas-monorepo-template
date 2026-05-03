FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/worker/package.json apps/worker/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm --filter @template/worker build

FROM base AS runner
ENV NODE_ENV=production
COPY --from=build /app/package.json /app/pnpm-lock.yaml /app/pnpm-workspace.yaml ./
COPY --from=build /app/apps/worker/package.json apps/worker/package.json
COPY --from=build /app/packages/config/package.json packages/config/package.json
COPY --from=build /app/apps/worker/dist apps/worker/dist
COPY --from=build /app/packages/config/src packages/config/src
RUN pnpm install --prod --frozen-lockfile
CMD ["node", "apps/worker/dist/index.js"]
