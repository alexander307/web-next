# Proposal

## Why

Выбор тарифа на странице /pricing не работает — кнопка "Выбрать" не визуализирует выбор. Причиной является то, что `selectedPlanId` в `mock-auth-context` вычисляется напрямую из localStorage при каждом рендере через `readTariff()`, но `useMemo` не пересчитывается при вызове `setSelectedPlanId`, так как зависит от `user` и `selectedPlanId` — а `selectedPlanId` не меняется, пока `user` не изменится.

Также на дашборде может отображаться лишняя иконка чата: `ChatNotificationBadge` показывает иконку при `!ready`, а `DashboardChatButton` — свою кнопку.

## What Changes

- Заменить прямое чтение из localStorage на `useState` с инициализацией из `readTariff`
- При вызове `setSelectedPlanId` / `setCompletedPlanId` обновлять state + localStorage
- Убрать `ChatNotificationBadge` с дашборда (оставить только `DashboardChatButton`)

## Capabilities

### Modified Capabilities
- `auth-session-ui`: поведение `selectedPlanId` / `completedPlanId` — должны обновляться реактивно

## Impact

- **mock-auth-context.tsx** — заменить вычисление на useState
- **dashboard/page.tsx** — убрать ChatNotificationBadge (оставить только DashboardChatButton)
