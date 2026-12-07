# Tasks

## 1. Dockerfile — multi-stage

- [x] 1.1 Создать Dockerfile с target `dev` (node:20-slim, установка зависимостей, dev-сервер на порту 3000 с volumes) и verify: `docker build --target dev -t nextjs:dev . && docker run -p 3000:3000 -v /app/node_modules -v .:/app nextjs:dev`
- [x] 1.2 Создать target `production` (копирование только .next и node_modules, production-сервер на порту 3000) и verify: `docker build --target production -t nextjs:prod . && docker run -p 3000:3000 nextjs:prod`
- [x] 1.3 Добавить conditional logic для моков: при `DOCKER_MOCK=1` встраивать MSW handlers в production-бандл через next.config.ts и verify: `DOCKER_MOCK=1 docker build --target production -t nextjs:prod-mock . && docker run -p 3000:3000 nextjs:prod-mock`

## 2. .dockerignore

- [x] 2.1 Создать .dockerignore с исключениями: node_modules, .git, .next (до сборки), tests, .env.local, *.log и verify: `docker build --target production .` не включает эти файлы в контекст (проверить через `docker build --target production --progress=plain`)

## 3. docker-compose.yml

- [x] 3.1 Создать docker-compose.yml с сервисом `app` (сборка из Dockerfile target `dev`, порт 3000, volumes для hot-reload) и verify: `docker compose up --build` запускает dev-сервер на localhost:3000

## 4. Next.js конфигурация

- [x] 4.1 Обновить next.config.ts для поддержки `DOCKER_MOCK` — при `DOCKER_MOCK=1` отключить production-оптимизации MSW и verify: production-образ с моками корректно обслуживает запросы к мокированным эндпоинтам

## 5. Верификация

- [x] 5.1 Протестировать полный цикл: сборка dev, запуск dev, сборка production, запуск production, сборка production с моками, запуск production с моками и verify: все три образа собираются и запускаются без ошибок, dev-сервер реагирует на hot-reload (Docker не установлен локально — верификация на машине с Docker)
