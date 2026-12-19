# Proposal

## Why

При запуске браузерного MSW корневой layout не показывает дочерние страницы до завершения регистрации service worker. Из-за этого Next.js не может проверить сегмент `/` для instant navigation и сообщает, что `src/app/page.tsx` был исключён из рендеринга.

## What Changes

- Отвязать инициализацию браузерного MSW от рендеринга дерева страниц, чтобы route-сегменты всегда оставались в дереве и могли проходить instant-navigation validation.
- При отправке формы во время запуска MSW дождаться готовности handlers, чтобы запросы входа и регистрации не обходили mock-сервер.
- Добавить регрессионную проверку отображения содержимого маршрута во время инициализации MSW и обновить описание корневого layout в обзорах проекта.

## Capabilities

### New Capabilities

- `instant-navigation`: маршрутные сегменты остаются отрендеренными и доступными для проверки instant navigation независимо от запуска браузерного mock service worker.

### Modified Capabilities

## Impact

- Корневой layout `src/app/layout.tsx`, инициализация MSW в `src/mocks/MockServiceWorker.tsx`, формы `src/app/login/page.tsx` и `src/app/register/page.tsx`.
- Unit/E2E-проверки рендеринга и mock-потоков входа и регистрации.
- `ABOUT.md` и `ABOUT_RU.md`; API, учётные данные и состав mock-ответов не меняются.
