# Design

## Context

Страница оплаты (`src/app/payment/page.tsx`) использует `useSearchParams()` для чтения параметра `plan` из URL. Next.js требует, чтобы все компоненты, использующие URL-хуки, были обёрнуты в `<Suspense>`. В текущем коде `useSearchParams()` вызывается напрямую в `PaymentPage`, что блокирует пререндеринг.

## Goals / Non-Goals

**Goals:**
- Исправить ошибку Next.js о `useSearchParams()` вне Suspense
- Сохранить текущую логику чтения `plan` из URL и контекста

**Non-Goals:**
- Изменение логики выбора тарифа
- Добавление новой навигации

## Decisions

1. **Извлечь `useSearchParams()` в подкомпонент** — создам `PaymentSearchParams` внутри `payment/page.tsx`, который читает `plan` из URL и возвращает его. Родительский `PaymentPage` обёртывает его в `<Suspense>`.

2. **Suspense boundary в том же файле** — не создаём отдельный файл, так как подкомпонент маленький и tightly coupled с `PaymentPage`.

3. **Fallback — заглушка** — пока Suspense разрешается, показываем тот же `CircularProgress`.
