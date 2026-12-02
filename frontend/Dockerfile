FROM node:22.12.0-bookworm-slim AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN npm install --global pnpm@12.14.0

WORKDIR /app

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM dependencies AS build

# Base URL of the API as seen by the browser. nginx proxies /api to the
# backend, so the default keeps every request on the same origin.
ARG PUBLIC_API_URL=/api
ENV PUBLIC_API_URL=$PUBLIC_API_URL

COPY . .
RUN pnpm build

FROM nginx:1.29-alpine AS runner

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Where nginx forwards /api; substituted into the template at startup.
ENV API_UPSTREAM=http://backend:3000

EXPOSE 80

HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget --quiet --spider http://127.0.0.1/healthz || exit 1
