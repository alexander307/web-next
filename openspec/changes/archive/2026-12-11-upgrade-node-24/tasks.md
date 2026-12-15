# Tasks

## 1. Dockerfile

- [x] 1.1 Обновить базовый образ на `node:24-slim` и проверить `docker build`

## 2. package.json

- [x] 2.1 Обновить `@types/node` с `^20` на `^22` и проверить `npm install`
- [x] 2.2 Добавить `"engines": {"node": ">=24.0.0"}` и проверить `npm install`

## 3. Lock file

- [x] 3.1 Пересобрать `package-lock.json` через `npm install` и проверить diff

## 4. Verification

- [x] 4.1 Запустить `npm run test` (lint + unit + docs + e2e) и проверить что все тесты проходят
- [x] 4.2 Запустить `docker compose build` и проверить что сборка завершается успешно

## Workflow follow-up

- Проверить артефакты через `openspec validate`
- Заархивировать change через `openspec archive` после успешной верификации
