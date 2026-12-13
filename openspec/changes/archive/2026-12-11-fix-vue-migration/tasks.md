# Tasks

## 1. Перемещение файлов в структуру проекта

- [x] 1.1 Переместить `tests/e2e/` и `tests/unit/` из `migrations/nextjs-to-vue-ssr/tests/` в `vue-ssr/tests/` и verify: `ls vue-ssr/tests/unit/` и `ls vue-ssr/tests/e2e/` показывают файлы
- [x] 1.2 Переместить `agents/` из `migrations/nextjs-to-vue-ssr/agents/` в `vue-ssr/.github/agents/` и verify: все 7 агент-файлов существуют в новой локации
- [x] 1.3 Удалить пустые директории `migrations/nextjs-to-vue-ssr/tests/` и `migrations/nextjs-to-vue-ssr/agents/` и verify: `ls migrations/nextjs-to-vue-ssr/` показывает только `vue-ssr/` и `docs/`

## 2. Создание entry-point и layouts

- [x] 2.1 Создать `vue-ssr/app.vue` с `<NuxtLayout>` и `<NuxtPage>` и verify: Nuxt находит entry-point (проверить `nuxt prepare`)
- [x] 2.2 Переместить `vue-ssr/Layout.vue` → `vue-ssr/layouts/default.vue` и verify: layout применяется к страницам (проверить рендеринг)

## 3. Исправление импортов

- [x] 3.1 Исправить импорты в `vue-ssr/pages/index.vue`: `../../mocks/users` → `@/mocks/users` и verify: `nuxt build` не ругается на unresolved modules
- [x] 3.2 Исправить импорты в `vue-ssr/pages/dashboard.vue`: `../../composables/mock-auth` → `@/composables/mock-auth` и verify: `nuxt build` проходит
- [x] 3.3 Исправить импорты во всех страницах (`register.vue`, `login.vue`, `pricing.vue`, `payment.vue`): заменить все `../../` пути на `@/` и verify: `nuxt build` проходит без ошибок импорта
- [x] 3.4 Исправить импорты Vuetify в `vue-ssr/pages/dashboard.vue`: удалить `import { VContainer, VCard, ... } from 'vuetify/components'` и verify: компоненты работают без явного импорта

## 4. Исправление конфигурации

- [x] 4.1 Проверить `vue-ssr/tsconfig.json`: убедиться что `@/*` алиас настроен и `include` покрывает все `.vue` файлы и verify: `nuxt prepare` проходит без TypeScript ошибок
- [x] 4.2 Проверить `vue-ssr/nuxt.config.ts`: убедиться что `vuetify-nuxt-module` настроен корректно и verify: Vuetify компоненты рендерятся

## 5. Верификация

- [x] 5.1 Протестировать полный цикл: `npm install` → `nuxt prepare` → `npm run build` → `npm run dev` и verify: проект запускается на порту 3000, все 6 страниц загружаются без ошибок в консоли
