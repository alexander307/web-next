# Design

## Context

Сайт — персональная визитка разработчика на Next.js 16 (App Router, MUI v6). Текущий `layout.tsx` содержит минимальные metadata (`title: "Next.js App"`, `description: "Application built with Next.js."`). Нет structured data, sitemap, robots.txt, openGraph, Twitter cards и англоязычной версии.

## Goals / Non-Goals

**Goals:**
- Полная SEO-оптимизация главной страницы (metadata, JSON-LD, sitemap, robots.txt)
- Англоязычная версия главной `/en` с полным контентом
- SEO-страница `/seo` с FAQ и canonical на `/`
- OG image для карточек в соцсетях

**Non-Goals:**
- Верификация в Google Search Console / Яндекс Вебмастер (только placeholders)
- Мультиязычность других страниц (только главная)
- Анимации или визуальные изменения UI
- Бэкенд-изменения

## Decisions

### 1. Metadata через Next.js Metadata API

**Решение:** Использовать `export const metadata: Metadata` в `layout.tsx` для всех meta-тегов, openGraph и Twitter cards.

**Почему:** Next.js 16 поддерживает этот API нативно. Metadata API позволяет задать все SEO-поля без кастомных head-компонентов.

**Альтернативы:** `<head>` секция в `app/layout.tsx` — устарела в App Router.

### 2. JSON-LD как Server Component

**Решение:** Добавить `<script type="application/ld+json">` прямо в `RootLayout` как Server Component.

**Почему:** JSON-LD не должен попадать в клиентский бандл. Server Component гарантирует SSR и отсутствие hydration mismatch.

**Альтернативы:** Отдельный компонент — избыточно для одного script-тега.

### 3. Динамические sitemap и robots через Next.js API

**Решение:** Использовать `sitemap.ts` и `robots.ts` в `src/app/` — Next.js 13+ поддерживает это нативно.

**Почему:** Не требует middleware или API routes. Next.js автоматически генерирует `/sitemap.xml` и `/robots.txt` из этих файлов.

**Альтернативы:** Статические файлы `sitemap.xml` и `robots.txt` в `public/` — не поддерживают динамические URL.

### 4. Англоязычная версия как отдельный маршрут

**Решение:** Создать `src/app/en/page.tsx` — дублирование главной с английским переводом.

**Почему:** Проще i18n-библиотек (next-intl, next-translate). Нет зависимости, нет runtime overhead. Каждая версия — отдельный статический page.

**Альтернативы:** next-intl — требует конфигурации, LOCALES, messages-файлов. Для двух страниц избыточно.

### 5. OG image — статический SVG

**Решение:** Создать `public/resume/og-image.svg` — минималистичный SVG с именем, должностью и городом.

**Почему:** SVG — вектор, не зависит от разрешения. Не требует генерации изображений при билде. Прост в поддержке.

**Альтернативы:** `@vercel/og` — требует edge runtime, увеличивает время билда. PNG — растр, сложнее обновлять.

### 6. SEO-страница с FAQ

**Решение:** Создать `src/app/seo/page.tsx` — контент-страница с описанием экспертизы и FAQ секцией. `lang="ru"`, canonical на `/`.

**Почему:** FAQ может попасть в featured snippets Google. Контент-насыщенная страница даёт дополнительные ключевые слова.

**Альтернативы:** Встроить FAQ в главную — перегрузит главную страницу.

## Risks / Trade-offs

[Risk] Дублирование контента между `/` и `/en` может быть расценен как duplicate content.
→ [Mitigation] hreflang-теги корректно связывают ru и en версии. Canonical на `/seo` указывает на `/`.

[Risk] SVG OG image может не рендериться в некоторых соцсетях (VK, Telegram).
→ [Mitigation] SVG поддерживается Twitter и LinkedIn. Для VK/Telegram можно позже заменить на PNG.

[Risk] Отсутствие верификации в поисковых системах может замедлить индексацию.
→ [Mitigation] Placeholder codes в metadata — пользователь заменит при верификации.

## Migration Plan

1. Создать все новые файлы (`en/page.tsx`, `seo/page.tsx`, `sitemap.ts`, `robots.ts`, `og-image.svg`)
2. Обновить `layout.tsx` (metadata + JSON-LD)
3. Обновить `page.tsx` (lang attribute)
4. Проверить билд: `npm run build`
5. Проверить мета-теги: открыть `/` и `/en` в браузере, проверить `<head>`
6. Проверить sitemap: `http://localhost:3000/sitemap.xml`
7. Проверить robots: `http://localhost:3000/robots.txt`
8. Проверить JSON-LD: Google Rich Results Test

## Open Questions

- Верификационные коды Google/Yandex — пользователь предоставит позже
- Нужна ли OG image для VK-specific (1200x628 vs стандарт 1200x630)
- Планируется ли добавление других страниц с i18n (pricing, dashboard)?
