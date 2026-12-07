# Design

## Context

Проект — Next.js 16 приложение с MUI, MSW моками и Playwright тестами. Docker-конфигурация отсутствует полностью. MSW используется в двух режимах: browser (Service Worker) для клиентского кода и node (setupServer) для серверных тестов. В layout.tsx моки включены постоянно через `MockServiceWorker` и `MockAuthProvider`.

## Goals / Non-Goals

**Goals:**
- Multi-stage Dockerfile с dev и production targets
- docker-compose.yml для dev-запуска
- `.dockerignore` для оптимизации контекста
- Поддержка моков в production через `DOCKER_MOCK=1`

**Non-Goals:**
- CI/CD интеграция (GitHub Actions, GitLab CI и т.д.)
- Оркестрация с БД (PostgreSQL, Redis)
- Multi-arch образы (arm64, etc.)
- Оптимизация размера образа beyond стандартного node-slim

## Decisions

### Решение 1: Multi-stage Dockerfile вместо отдельных Dockerfile

**Выбор:** Один `Dockerfile` с двумя targets (`dev` и `production`).

**Альтернативы:**
- Два отдельных файла (`Dockerfile.dev`, `Dockerfile.prod`) — усложняет поддержку, дублирование базовых шагов
- Один flat Dockerfile — неоптимальный размер production образа

**Рациона:** Multi-stage — стандартная практика Docker, позволяет переиспользовать базовые шаги и получать минимальный production образ.

### Решение 2: ENV-флаг для моков

**Выбор:** `DOCKER_MOCK=1` при сборке production-образа встраивает MSW через `next.config.ts` и модифицирует `layout.tsx`.

**Альтернативы:**
- Отдельный `Dockerfile.mock` — дублирование, сложнее поддерживать
- Переключение на рантайме — MSW browser mode не работает в SSR/production без браузера

**Рациона:** Сборка со встроенными моками — единственный надёжный способ. Флаг `DOCKER_MOCK` контролирует conditional logic в `next.config.ts` и условную рендеринг моков в layout.

### Решение 3: node:20-slim как базовый образ

**Выбор:** `node:20-slim` для dev, `node:20-slim` с production-зависимостями для production.

**Альтернативы:**
- `node:20-alpine` — проблемы с native deps, gyp
- `node:20` — слишком большой (~1GB)

**Рациона:** `slim` — баланс между размером и совместимостью. Next.js стабильно работает на slim.

### Решение 4: docker-compose без БД

**Выбор:** Только сервис `app` с volume mount для hot-reload.

**Рациона:** Пользователь подтвердил этот выбор. БД — ответственность приложения, не Docker-изменения.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| MSW worker не работает в production SSR | При `DOCKER_MOCK=1` используем `setupServer` вместо `setupWorker`, моки работают на уровне node |
| Hot-reload через volume mount медленный на macOS | docker-compose уже использует `-v .:/app` — это стандартная практика, скорость приемлемая |
| Бинарный размер production образа | node:20-slim ~250MB, production билд Next.js добавляет ~50MB — приемлемо |
| MSW handlers могут конфликтовать с реальным API | Флаг `DOCKER_MOCK` контролирует полный цикл: сборку и рендеринг. Без флага — чистое приложение |

## Migration Plan

1. Создать Dockerfile, .dockerignore, docker-compose.yml
2. Протестировать локально: `docker compose up --build`
3. Протестировать production: `docker build --target production`
4. Протестировать mock-mode: `DOCKER_MOCK=1 docker build --target production`

## Open Questions

Нет. Все вопросы разрешены в ходе уточнения склпа.
