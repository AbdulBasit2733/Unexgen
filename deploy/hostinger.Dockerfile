FROM node:22-bookworm-slim AS build
WORKDIR /build
ENV NEXT_TELEMETRY_DISABLED=1 HOSTINGER_BUILD=1
RUN npm install -g pnpm@11.29.1 --no-audit --no-fund
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Hoist dependencies so the ZIP doesn't depend on pnpm's symlink layout.
RUN printf '\nnodeLinker: hoisted\n' >> pnpm-workspace.yaml && pnpm install --frozen-lockfile
COPY next.config.mjs tsconfig.json next-env.d.ts postcss.config.mjs proxy.ts ./
COPY app ./app
COPY components ./components
COPY lib ./lib
COPY public ./public
RUN pnpm run build

FROM node:22-bookworm-slim AS pack
RUN apt-get update && apt-get install -y --no-install-recommends zip unzip
WORKDIR /bundle
COPY --from=build /build/.next/standalone/ ./runtime/
COPY --from=build /build/.next/static/ ./runtime/.next/static/
COPY public/ ./runtime/public/
COPY deploy/server.js deploy/package.json ./
RUN zip -q -r /unexgen-production.zip . && unzip -q /unexgen-production.zip -d /verify
WORKDIR /verify
COPY deploy/check.mjs /check.mjs
RUN --network=none node /check.mjs

FROM scratch
COPY --from=pack /unexgen-production.zip /
