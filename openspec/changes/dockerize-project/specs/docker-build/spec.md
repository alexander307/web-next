# Spec Delta

## Purpose

Обеспечивает сборку проекта в Docker-образы для dev и production окружений с поддержкой моков через переменную окружения.

## ADDED Requirements

### Requirement: Dev образ

Система SHALL предоставляет Docker-образ для локальной разработки с поддержкой hot-reload.

#### Scenario: Сборка dev образа

- **GIVEN** проект содержит Dockerfile с target `dev`
- **WHEN** выполняется `docker build --target dev -t nextjs:dev .`
- **THEN** образ собирается успешно и содержит node_modules, исходный код и установленный Next.js

#### Scenario: Запуск dev сервера

- **GIVEN** dev образ собран
- **WHEN** запускается `docker run -p 3000:3000 -v /app/node_modules -v .:/app nextjs:dev`
- **THEN** Next.js dev-сервер запускается на порту 3000 и реагирует на изменения файлов через volume mount

### Requirement: Production образ

Система SHALL предоставляет минимальный Docker-образ для production-запуска.

#### Scenario: Сборка production образа

- **GIVEN** проект содержит Dockerfile с target `production`
- **WHEN** выполняется `docker build --target production -t nextjs:prod .`
- **THEN** образ собирается успешно, содержит только production-зависимости и готовый бинарный билд Next.js

#### Scenario: Запуск production образа

- **GIVEN** production образ собран
- **WHEN** запускается `docker run -p 3000:3000 nextjs:prod`
- **THEN** Next.js production-сервер запускается на порту 3000 и обслуживает запросы

### Requirement: Мок-режим

Система SHALL поддерживает запуск приложения на моках через переменную окружения.

#### Scenario: Production с моками

- **GIVEN** установлен флаг `DOCKER_MOCK=1`
- **WHEN** собирается production-образ `DOCKER_MOCK=1 docker build --target production -t nextjs:prod-mock .`
- **THEN** MSW worker встраивается в бандл и моки работают в production-режиме

#### Scenario: Production без моков

- **GIVEN** флаг `DOCKER_MOCK` не установлен или равен `0`
- **WHEN** собирается production-образ `docker build --target production -t nextjs:prod .`
- **THEN** MSW не встраивается в бандл, приложение использует реальное API

### Requirement: Docker Compose

Система SHALL предоставляет docker-compose.yml для удобного запуска dev-сервиса.

#### Scenario: Запуск через compose

- **GIVEN** проект содержит `docker-compose.yml`
- **WHEN** выполняется `docker compose up --build`
- **THEN** dev-сервер запускается на порту 3000 с настроенными volumes для hot-reload

### Requirement: Docker ignore

Система SHALL исключает ненужные файлы из Docker-контекста.

#### Scenario: .dockerignore excludes

- **GIVEN** проект содержит `.dockerignore`
- **WHEN** выполняется сборка Docker-образа
- **THEN** node_modules, .git, локальные артефакты сборки и тесты не включаются в Docker-контекст
