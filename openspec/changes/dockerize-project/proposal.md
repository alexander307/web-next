# Proposal

## Why

Проект не имеет контейнерной сборки и не может быть деплоируется в изолированном окружении. Отсутствие Docker-конфигурации препятствует воспроизводимым сборкам, единообразному запуску в dev и production, а также CI/CD пайплайнам.

## What Changes

- Multi-stage Dockerfile: dev-этап (сборка + dev-сервер с hot-reload) и production-этап (минимальный образ с готовым билдом)
- `.dockerignore` для исключения node_modules, .git, локальных артефактов
- `docker-compose.yml` для запуска dev-сервиса с volumes для hot-reload
- Поддержка моков через ENV-флаг `DOCKER_MOCK=1` — при сборке production-образа включается режим моков (MSW worker встраивается в бандл)
- Dev-образ запускает `npm run dev`, production-образ запускает `npm run start`

## Capabilities

### New Capabilities

- `docker-build`: способность проекта собираться в Docker-образы для dev и production окружений, с поддержкой моков через переменную окружения

### Modified Capabilities

<!-- None -->

## Impact

- Новые файлы: `Dockerfile`, `.dockerignore`, `docker-compose.yml`
- Изменение конфигурации Next.js: настройка `next.config.ts` для стабильных хостов в Docker
- Зависимости: docker и docker-compose как внешнее требование для сборки и запуска
- Моки: MSW worker должен быть доступен в production-режиме при `DOCKER_MOCK=1`
