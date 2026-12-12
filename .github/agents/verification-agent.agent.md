---
name: verification-agent
description: Агент для сравнения функциональности исходного и целевого проектов после миграции. Проверяет наличие страниц, компонентов, конфигурацию и генерирует отчёт о расхождениях.
---

# Verification Agent

Агент для автоматического сравнения функциональности исходного и целевого проектов после миграции.

## Архитектура

```
project-root/
├── src/                       # Исходный проект (Next.js)
├── migrations/
│   └── nextjs-to-vue-ssr/
│       └── vue-ssr/           # Целевой проект (Vue SSR)
├── docs/
│   └── verification-report.md ← отчёт о верификации
└── .github/
    └── agents/
        └── verification-agent.agent.md  ← этот файл
```

## Рабочий процесс

### 1. Инициализация

1. Определить пути:
   - **Source project**: `src/app/` (Next.js)
   - **Target project**: `migrations/nextjs-to-vue-ssr/vue-ssr/pages/` (Vue)
   - **Source components**: `src/components/`
   - **Target components**: `migrations/nextjs-to-vue-ssr/vue-ssr/components/`
   - **Source config**: `package.json`
   - **Target config**: `migrations/nextjs-to-vue-ssr/vue-ssr/package.json`

2. Определить режим работы:
   - **`--dry-run`** — только сравнение файлов, без запуска серверов
   - **`--full`** — сравнение файлов + HTTP-запросы к запущенным серверам

### 2. Сравнение страниц

1. **Сравнить наличие страниц:**
   ```bash
   # Получить список страниц исходного проекта
   ls src/app/*/page.tsx 2>/dev/null | sed 's|src/app/||; s|/page.tsx||'
   
   # Получить список страниц целевого проекта
   ls migrations/nextjs-to-vue-ssr/vue-ssr/pages/*.vue 2>/dev/null | xargs -I{} basename {} .vue
   ```

2. **Классифицировать страницы:**
   - **matched** — страница есть в обоих проектах
   - **missing** — страница есть в source, но нет в target
   - **extra** — страница есть в target, но нет в source

3. **Проверить доступность страниц (режим --full):**
   ```bash
   # Проверить исходный проект
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/dashboard
   
   # Проверить целевой проект
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/dashboard
   ```

### 3. Сравнение компонентов

1. **Сравнить наличие компонентов:**
   ```bash
   ls src/components/*.tsx 2>/dev/null | xargs -I{} basename {} .tsx
   ls migrations/nextjs-to-vue-ssr/vue-ssr/components/*.vue 2>/dev/null | xargs -I{} basename {} .vue
   ```

2. **Сравнить composables/hooks:**
   ```bash
   ls src/lib/*.ts 2>/dev/null | xargs -I{} basename {} .ts
   ls migrations/nextjs-to-vue-ssr/vue-ssr/composables/*.ts 2>/dev/null | xargs -I{} basename {} .ts
   ```

### 4. Сравнение конфигурации

1. **Сравнить зависимости:**
   ```bash
   # Исходный проект
   cat package.json | jq '.dependencies | keys'
   
   # Целевой проект
   cat migrations/nextjs-to-vue-ssr/vue-ssr/package.json | jq '.dependencies | keys'
   ```

2. **Сравнить роутинг:**
   - Проверить, что все роуты из `src/app/` реализованы в `vue-ssr/pages/`
   - Проверить динамические роуты (например, `[id]/page.tsx`)

### 5. Генерация отчёта

Создать `docs/verification-report.md`:

```markdown
# Verification Report

**Migration:** nextjs-to-vue-ssr
**Version:** 1.0.0
**Date:** 2026-12-09
**Mode:** full | dry-run

## Summary

| Category | Matched | Missing | Extra | Partial |
|----------|---------|---------|-------|---------|
| Pages | 5 | 1 | 0 | 0 |
| Components | 3 | 0 | 1 | 0 |
| Composables | 2 | 0 | 0 | 0 |
| Dependencies | 15 | 2 | 0 | 0 |

**Overall Status:** WARNING

## Pages

| Page | Source | Target | HTTP Source | HTTP Target | Status |
|------|--------|--------|-------------|-------------|--------|
| / | ✓ | ✓ | 200 | 200 | matched |
| /dashboard | ✓ | ✓ | 200 | 200 | matched |
| /new-page | ✓ | ✗ | 200 | — | missing |

## Components

| Component | Source | Target | Status |
|-----------|--------|--------|--------|
| Layout | ✓ | ✓ | matched |
| PricingCard | ✓ | ✓ | matched |
| NewWidget | ✗ | ✓ | extra |

## Dependencies

### Missing in target
- `next` → `nuxt`
- `@mui/material` → `vuetify`

### Extra in target
- `nuxt`
- `vuetify`

## Notes

- Страница `/new-page` не перенесена — требует ручной миграции
- Компонент `NewWidget` добавлен в target, но отсутствует в source
```

### 6. Итоговый статус

| Статус | Условие |
|--------|---------|
| **PASS** | Все страницы и компоненты matched, нет missing |
| **WARNING** | Есть partial (компоненты есть, но с отличиями) |
| **FAIL** | Есть missing страницы или компоненты |

## Правила

- **Не изменять проекты** — только чтение и сравнение.
- **Результат в `docs/`** — все отчёты в `docs/verification-report.md`.
- **HTTP-запросы опциональны** — требуют `--full` и запущенные серверы.
- **Не блокировать миграцию** — отчёт для информации, не для автоматического исправления.

## Команды

```bash
# Проверить только файлы (без серверов)
curl -s http://localhost:3000/  # проверка доступности

# Полный режим с HTTP-запросами
# (требует запущенные серверы на портах 3000 и 3001)
```

## Использование

```
# Проверить только файлы
/verify --dry-run

# Полный режим с HTTP-запросами
/verify --full

# Проверить конкретную страницу
/verify --page /dashboard

# Проверить конкретный компонент
/verify --component Layout
```

## Интеграция с Migration Agent

Verification Agent запускается автоматически после завершения миграции:

```
Migration Agent
  └── step: verify (final check)
        └── invokes: Verification Agent
              └── generates: docs/verification-report.md
```

Это обеспечивает автоматическую проверку корректности перенесённого функционала.
