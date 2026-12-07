# Migrations Tracker

Список миграций проекта. Каждая миграция — это процесс трансформации проекта из одного стека технологий в другой.

## Текущая миграция

### `nextjs-to-vue-ssr`

| Параметр       | Значение                                       |
| -------------- | ---------------------------------------------- |
| **ID**         | `nextjs-to-vue-ssr`                            |
| **Статус**     | `planned` — `planned`, `in-progress`, `done`   |
| **Откуда**     | Next.js 16 (App Router, React 19)              |
| **Куда**       | Vue 3 + SSR (Composition API, Nuxt.js-style)   |
| **Исходный путь**   | `./` (текущий проект)                         |
| **Результат**  | `../migrations/nextjs-to-vue-ssr/vue-ssr/` (параллельная папка) |
| **Начало**     | —                                              |
| **Завершение** | —                                              |
| **Заметки**    | Первая миграция проекта. Автоматическая конвертация страниц, компонентов, агентов и тестов. |

## Шаги миграции

### Шаг 1: Анализ исходного проекта (Next.js)

- [ ] Сканирование структуры Next.js проекта
- [ ] Определение роутинга (App Router pages/)
- [ ] Выявление компонентов и их зависимостей
- [ ] Анализ состояния (localStorage, context, mock auth)
- [ ] Изучение серверных методов и API-клиентов
- [ ] Определение используемых библиотек (MUI, MSW, Testing Library)

### Шаг 2: Конвертация страниц и роутинга

- [ ] Маппинг Next.js App Router → Vue Router + Nuxt pages/
- [ ] Конвертация JSX/TSX → Vue SFC (`<script setup>`, `<template>`, `<style>`)
- [ ] Перенос layout-структур (Next.js layout.tsx → Nuxt layout)
- [ ] Адаптация динамических маршрутов (`[id]` → `[id]`)
- [ ] Конвертация мета-данных страниц (SEO, OG теги)

### Шаг 3: Конвертация компонентов

- [ ] React JSX → Vue SFC
- [ ] Маппинг хуков: `useState` → `ref()` / `reactive()`, `useEffect` → `onMounted` / `onBeforeUnmount`
- [ ] Перевод контекста (React Context) → Vue provide/inject или Pinia store
- [ ] Маппинг MUI компонентов → Vuetify / PrimeVue / Ant Design Vue
- [ ] Конвертация API-клиента под Vue (axios/composables)

### Шаг 4: Миграция тестов

- [ ] React Testing Library → Vue Test Utils
- [ ] `describe` / `it` / `expect` → Vitest (совместимо)
- [ ] Маппинг render/mount для Vue-компонентов
- [ ] Адаптация MSW-моков под Vue-приложение
- [ ] Адаптация e2e-тестов (Playwright — совместим)

### Шаг 5: Миграция агентов

- [ ] Агенты `.github/agents/*.agent.md` → конвертация инструкций
- [ ] Агенты, использующие bash-команды — сохраняются как есть
- [ ] Агенты, привязанные к Next.js-специфичным файлам — адаптируются
- [ ] `project-overview` — обновлён для Vue/Nuxt структуры
- [ ] `bilingual-comments` — адаптирован для SFC вместо TSX
- [ ] `commit-agent` — совместим, не требует изменений
- [ ] `api-type-syncer` — совместим, не требует изменений
- [ ] `opsx-change-tracker` — совместим, не требует изменений
- [ ] `test-author` — адаптирован для Vue Test Utils

### Шаг 6: Миграция конфигурации и инструментов

- [ ] `next.config.ts` → `nuxt.config.ts`
- [ ] `tsconfig.json` — адаптация путей и опций
- [ ] `eslint` — замена `eslint-config-next` на Vue-правила
- [ ] `vitest.config.ts` — обновление для Vue
- [ ] `playwright.config.ts` — совместим
- [ ] `package.json` — замена зависимостей (React → Vue, MUI → Vue UI lib)

### Шаг 7: Финальная проверка

- [ ] Все страницы работают в Vue SSR
- [ ] Все тесты проходят
- [ ] Линтинг проходит
- [ ] Сборка проходит (`npm run build`)
- [ ] Документация (`ABOUT.md`, `ABOUT_RU.md`) обновлена

## Прошлые миграции

_(пока нет)_

## Будущие миграции

_(запланированы по мере необходимости)_
