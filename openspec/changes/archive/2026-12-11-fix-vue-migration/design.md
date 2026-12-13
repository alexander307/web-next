# Design

## Context

Миграция Next.js → Vue SSR была выполнена агентом. Исходный проект (Next.js 16, App Router, MUI) конвертирован в Nuxt 3 проект. Текущая структура:

```
migrations/nextjs-to-vue-ssr/
├── vue-ssr/          # Основной проект (неполный)
│   ├── pages/        # 6 страниц
│   ├── components/   # 2 компонента
│   ├── composables/  # 2 composables (Pinia, API)
│   ├── types/        # TypeScript типы
│   ├── mocks/        # MSW handlers
│   └── tests/        # Только setup.ts
├── tests/            # ← ВЫНЕСЕНЫ наружу (дублируют vue-ssr/tests/)
├── agents/           # ← ВЫНЕСЕНЫ наружу (агенты GigaCode)
└── docs/             # Документация
```

Проблемы:
1. Отсутствует `app.vue` — Nuxt не может запуститься
2. `Layout.vue` в корне `vue-ssr/` вместо `layouts/`
3. Страницы используют `../../mocks/users` вместо `@/mocks/users`
4. Прямые импорты `vuetify/components` вместо глобальных компонентов
5. `tests/` и `agents/` вынесены за пределы проекта

## Goals / Non-Goals

**Goals:**
- Исправить структуру файлов: всё внутри `vue-ssr/`
- Создать `app.vue` entry-point
- Переместить `Layout.vue` в `layouts/`
- Исправить все импорты на `@/` алиасы
- Исправить Vuetify импорты
- Проект должен собираться и запускаться

**Non-Goals:**
- Конвертация бизнес-логики (уже сделана)
- Добавление нового функционала
- CI/CD интеграция
- Оптимизация размера бандла

## Decisions

### Решение 1: Entry-point `app.vue`

**Выбор:** Создать `vue-ssr/app.vue` с `<NuxtLayout>` и `<NuxtPage>`.

**Альтернативы:**
- `pages/_all.vue` — не работает, Nuxt требует `app.vue` или `pages/`
- Inline layout в каждой странице — дублирование

**Рациона:** `app.vue` — стандарт Nuxt 3. Содержит `<NuxtLayout>` и `<NuxtPage>`.

### Решение 2: Layouts в `layouts/`

**Выбор:** Переместить `Layout.vue` → `layouts/default.vue`.

**Альтернативы:**
- Оставить как `Layout.vue` — Nuxt не подключит автоматически
- Создать `layouts/app.vue` — избыточно, `default` — стандарт

**Рациона:** Nuxt автоматически использует `layouts/default.vue` как default layout.

### Решение 3: Алиасы `@/` для импортов

**Выбор:** Заменить все `../../` импорты на `@/` алиасы.

**Альтернативы:**
- Относительные пути — хрупкие, ломаются при перемещении файлов
- `$` алиас — конфликт с Vue template syntax

**Рациона:** `@/` — стандарт Nuxt, настроен в `tsconfig.json` и `nuxt.config.ts`.

### Решение 4: Глобальные компоненты Vuetify

**Выбор:** Удалить явные импорты `vuetify/components`, использовать глобальные теги.

**Альтернативы:**
- Сохранить явные импорты — работает, но избыточно с Nuxt Vuetify модулем
- Настроить `vuetify-nuxt-module` для tree-shaking — требует дополнительной конфигурации

**Рациона:** `vuetify-nuxt-module` автоматически регистрирует все компоненты глобально. Tree-shaking работает на этапе сборки.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| `vuetify-nuxt-module` может не поддерживать все компоненты | Проверить документацию модуля, использовать `vuetify` напрямую если нужно |
| Перемещение файлов может сломать ссылки в документации | Обновить `docs/` при перемещении |
| `@/` алиасы могут не работать в некоторых файлах (например, `vitest.config.ts`) | Использовать относительные пути для конфигурационных файлов |

## Migration Plan

1. Переместить `tests/` → `vue-ssr/tests/` (слить с существующим `vue-ssr/tests/`)
2. Переместить `agents/` → `vue-ssr/.github/agents/` (агенты GigaCode)
3. Переместить `Layout.vue` → `vue-ssr/layouts/default.vue`
4. Создать `vue-ssr/app.vue`
5. Исправить импорты во всех страницах и компонентах
6. Исправить Vuetify импорты
7. Проверить сборку: `npm run build`

## Open Questions

Нет. Все вопросы разрешены в ходе анализа.
