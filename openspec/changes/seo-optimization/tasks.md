# Tasks

## 1. OG Image

- [ ] 1.1 Создать `public/resume/og-image.svg` — минималистичный SVG с именем, должностью и городом, и проверить что рендерится корректно

## 2. Metadata и JSON-LD в layout

- [ ] 2.1 Обновить `src/app/layout.tsx`: title, description, keywords, lang="ru", и проверить что meta-теги появились в `<head>`
- [ ] 2.2 Добавить openGraph и Twitter cards metadata в `layout.tsx` и проверить через https://validator.opengraph.xyz
- [ ] 2.3 Добавить JSON-LD Person schema в `layout.tsx` и проверить через https://search.google.com/test/rich-results
- [ ] 2.4 Добавить hreflang-теги (ru ↔ en) в `layout.tsx` и проверить что оба направления присутствуют

## 3. Sitemap и robots

- [ ] 3.1 Создать `src/app/sitemap.ts` с динамической генерацией sitemap и проверить что `/sitemap.xml` возвращает валидный XML
- [ ] 3.2 Создать `src/app/robots.ts` и проверить что `/robots.txt` содержит `Allow: /` и ссылку на sitemap

## 4. Англоязычная версия главной

- [ ] 4.1 Создать `src/app/en/page.tsx` с полным переводом всех секций и проверить что страница рендерится с `lang="en"`
- [ ] 4.2 Добавить английские SEO-мета-теги в `en/page.tsx` и проверить что metadata отличается от русской версии

## 5. SEO-страница с FAQ

- [ ] 5.1 Создать `src/app/seo/page.tsx` с контентом о экспертизе и FAQ секцией, и проверить что страница рендерится
- [ ] 5.2 Добавить `<link rel="canonical" href="/">` в `seo/page.tsx` и проверить что canonical присутствует в `<head>`

## 6. Верификация

- [ ] 6.1 Запустить `npm run build` и убедиться что билд проходит без ошибок
- [ ] 6.2 Проверить все страницы в dev-сервере: `/`, `/en`, `/seo`, `/sitemap.xml`, `/robots.txt`

## Workflow follow-up

- Заархивировать change после прохождения ревью проекта
- Проверить архивный результат
