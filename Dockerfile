# ===========================
# Stage: base (общая)
# ===========================
FROM node:20-slim AS base

# ENV DOCKER_MOCK доступен на всех этапах
# DOCKER_MOCK=1 — встроить MSW моки в production-бандл

WORKDIR /app

COPY package.json package-lock.json ./

# ===========================
# Stage: deps (зависимости)
# ===========================
FROM base AS deps

RUN npm ci

# ===========================
# Stage: dev (разработка)
# ===========================
FROM deps AS dev

COPY . .

EXPOSE 3000

CMD ["node", "node_modules/next/dist/bin/next", "dev", "-p", "3000"]

# ===========================
# Stage: production (продакшн)
# ===========================
FROM deps AS production

ARG DOCKER_MOCK=0

# Копирование исходного кода
COPY --chown=node:node . .

# Инициализация MSW worker (если DOCKER_MOCK=1)
RUN if [ "$DOCKER_MOCK" = "1" ]; then \
      npx msw init public --quiet; \
    fi

# Сборка Next.js приложения
RUN npm run build

USER node

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "node_modules/next/dist/bin/next", "start", "-p", "3000"]
