# Spec Delta

## Purpose

Обеспечивает корректную структуру и запуск Vue SSR проекта (Nuxt 3), сгенерированного из Next.js, с правильной организацией файлов, импортов и конфигурации.

## ADDED Requirements

### Requirement: Структура проекта Vue SSR

Проект Vue SSR SHALL иметь стандартную структуру Nuxt 3 с entry-point `app.vue`, layouts в `layouts/`, pages в `pages/`, и компонентами в `components/`.

#### Scenario: Entry-point существует

- **GIVEN** проект находится в `vue-ssr/`
- **WHEN** проверяется наличие файлов
- **THEN** файл `app.vue` существует в корне `vue-ssr/`

#### Scenario: Layouts в правильной директории

- **GIVEN** проект содержит кастомный layout
- **WHEN** layout перемещён в `vue-ssr/layouts/`
- **THEN** Nuxt автоматически подключает его как default layout

#### Scenario: Тесты внутри проекта

- **GIVEN** проект содержит unit и e2e тесты
- **WHEN** проверяется структура
- **THEN** тесты находятся в `vue-ssr/tests/unit/` и `vue-ssr/tests/e2e/`

### Requirement: Корректные импорты

Все страницы и компоненты SHALL использовать алиасы `@/` для импорта модулей проекта.

#### Scenario: Импорты разрешаются

- **GIVEN** страница импортирует данные из `mocks/users.ts`
- **WHEN** используется `import { mockUsers } from '@/mocks/users'`
- **THEN** модуль разрешается корректно через tsconfig `@/*` алиас

#### Scenario: Импорты Vuetify компонентов

- **GIVEN** страница использует Vuetify компоненты
- **WHEN** используются глобальные теги `<VBtn>`, `<VCard>` без явного импорта
- **THEN** компоненты доступны через Nuxt Vuetify модуль

### Requirement: Сборка и запуск

Проект Vue SSR SHALL собираться командой `npm run build` и запускаться командой `npm run dev`.

#### Scenario: Сборка проходит успешно

- **GIVEN** все файлы структуры исправлены
- **WHEN** выполняется `npm run build`
- **THEN** сборка завершается без ошибок TypeScript и Nuxt

#### Scenario: Dev сервер запускается

- **GIVEN** проект собран
- **WHEN** выполняется `npm run dev`
- **THEN** сервер запускается на порту 3000 и обслуживает страницы

### Requirement: Роутинг и Layout

Все страницы SHALL оборачиваться в default layout, а роутинг SHALL соответствовать страницам в `pages/`.

#### Scenario: Default layout применяется

- **GIVEN** файл `layouts/default.vue` существует
- **WHEN** навигация на любую страницу
- **THEN** layout оборачивает контент страницы

#### Scenario: Роуты соответствуют страницам

- **GIVEN** файлы в `pages/` соответствуют роутам
- **WHEN** пользователь переходит по URL `/dashboard`
- **THEN** отображается `pages/dashboard.vue`
