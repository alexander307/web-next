# Proposal

## Why

Страница оплаты (`src/app/payment/page.tsx`) использует `useSearchParams()` из `next/navigation` напрямую в Client Component. Next.js требует, чтобы любой компонент, использующий URL-хуки (`useSearchParams`, `usePathname`), был обёрнут в `<Suspense>`. Без этого страница не может быть пререндерена, что вызывает ошибку и блокирует рендеринг.

## What Changes

- Создать подкомпонент `PaymentSearchParams`, который читает `useSearchParams()` и обёрнут в `<Suspense>`.
- Перенести логику чтения `plan` из URL в этот подкомпонент.
- `PaymentPage` передаёт `planId` из подкомпонента через props.

## Capabilities

Нет новых возможностей — исправление ошибки Next.js.

### Modified Capabilities

Нет изменений требований.

## Impact

- `src/app/payment/page.tsx` — разделение на `PaymentSearchParams` (в Suspense) и `PaymentPage`.
