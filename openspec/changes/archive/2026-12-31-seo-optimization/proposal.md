# Proposal

## Why

Сайт-визитка разработчика не оптимизирован для поисковых систем: базовые meta-теги не содержат ключевых слов, отсутствуют structured data (JSON-LD), sitemap и canonical-страницы. Поисковые системы не понимают, что это персональное портфолио, что снижает видимость в результатах поиска и делает карточки при шаринге в мессенджерах пустыми.

## What Changes

- Обновление `Metadata` в `layout.tsx`: title, description, keywords, openGraph, Twitter cards, authors, alternates (ru/en), robots
- Добавление JSON-LD Person schema в layout (имя, должность, локация, навыки, sameAs ссылки)
- Создание динамического `sitemap.ts` и `robots.ts`
- Создание полной английской версии главной страницы `/en/page.tsx`
- Создание SEO-страницы `/seo/page.tsx` с контентом и FAQ (canonical на `/`)
- Генерация OG image (`public/resume/og-image.svg`) для карточек в соцсетях
- Обновление `lang` в `html` теге с `en` на `ru`

## Capabilities

### New Capabilities

- **seo-metadata**: Управление SEO-метаданными сайта — title, description, openGraph, Twitter cards, JSON-LD structured data, sitemap, robots.txt
- **i18n-homepage**: Мультиязычная главная страница (ru/en) с отдельными маршрутами и hreflang-связями

### Modified Capabilities

- *(none)*

## Impact

- `src/app/layout.tsx` — обновление metadata и JSON-LD
- `src/app/page.tsx` — minor: lang attribute
- `src/app/en/page.tsx` — новый файл (английская версия)
- `src/app/seo/page.tsx` — новый файл (SEO-страница)
- `src/app/sitemap.ts` — новый файл (динамическая sitemap)
- `src/app/robots.ts` — новый файл (robots.txt)
- `public/resume/og-image.svg` — новый файл (OG image)
- Зависимости: нет новых
