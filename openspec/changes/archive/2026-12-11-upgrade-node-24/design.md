# Design

## Context

Проект использует Node.js 20 (Docker `node:20-slim`). Node.js 20 достигнет EOL в апреле 2026. Next.js 16.5.0 требует Node >=20.9.0, MSW 2.15.0 — >=18, MUI 9.6.0 — без ограничений. Все зависимости совместимы с Node 24.

## Goals / Non-Goals

**Goals:**
- Обновить базовый Docker-образ до `node:24-slim`
- Обновить `@types/node` до `^22`
- Добавить `engines.node` в `package.json`
- Пересобрать `package-lock.json`

**Non-Goals:**
- Миграция на Vue SSR (отдельный change)
- Обновление Next.js или других зависимостей
- Изменение кода приложения
- Обновление CI action версий

## Decisions

### Решение: node:24-slim вместо node:24-alpine
**Rationale:** `slim` содержит glibc и стандартные утилиты (bash, coreutils), необходимые для корректной работы Next.js и некоторых npm-пакетов. `alpine` использует musl и может вызвать проблемы с нативными бинарными модулями.

### Решение: @types/node ^22 вместо ^24
**Rationale:** `@types/node@24` может ещё не быть стабильным. `@types/node@22` обратно совместим и корректно работает с Node 24 runtime, так как типы Node.js обратно совместимы в рамках major версии.

### Решение: без изменения CI
**Rationale:** GitHub Actions использует `docker/build-push-action`, который подтягивает образ из Dockerfile. Явного `actions/setup-node` нет — CI не зависит от версии Node на runner'е.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| MSW v2 может быть несовместим с Node 24 http internals | Проверить запуском `npm run test` после апгрейда |
| Playwright может требовать обновления | Playwright bundled в devDependencies, работает через свой Chromium |
| @types/node ^22 не покрывает новые API Node 24 | При появлении ошибок — обновить на @types/node@24 |
| Размер образа node:24-slim может отличаться | node:24-slim ~700MB, сопоставимо с node:20-slim |

## Migration Plan

1. Изменить 3 файла (Dockerfile, package.json, package-lock.json)
2. Запустить `npm run test` — lint + unit + e2e
3. Запустить `docker build` — проверить сборку
4. Задеплоить на staging

**Rollback:** откат 3 файлов + `npm install` (для lock) + `docker compose build`

## Open Questions

Нет.
