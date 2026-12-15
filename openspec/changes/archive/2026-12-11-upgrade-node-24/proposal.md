# Proposal

## Why

Node.js 20 достигнет EOL в апреле 2026 года. Апгрейд до Node 24 обеспечивает долгосрочную поддержку, производительность и безопасность. Next.js 16.5.0 и все зависимости совместимы с Node 24.

## What Changes

- Обновить базовый Docker-образ с `node:20-slim` на `node:24-slim`
- Обновить `@types/node` с `^20` на `^22`
- Добавить поле `engines` в `package.json`: `"node": ">=24.0.0"`
- Пересобрать `package-lock.json`

## Capabilities

### New Capabilities
- `runtime-environment`: требования к версии Node.js в Docker, CI и package.json

### Modified Capabilities
<!-- None — no spec-level behavior changes, only infrastructure -->

## Impact

- **Dockerfile** — базовый образ, размеры и бинарники Node
- **package.json** — `@types/node`, `engines`
- **package-lock.json** — полная пересборка
- **CI/CD** — GitHub Actions (Docker build), нет явного node setup
- **Тесты** — unit, e2e (Playwright), lint
