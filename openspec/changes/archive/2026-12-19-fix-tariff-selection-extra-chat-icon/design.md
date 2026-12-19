# Design

## Context

`mock-auth-context.tsx` хранит `selectedPlanId` и `completedPlanId` как вычисляемые значения из localStorage:
```ts
const tariffData = user ? readTariff(user.id) : { selected: null, completed: null };
const selectedPlanId = tariffData.selected;
const completedPlanId = tariffData.completed;
```

Проблема: `useMemo` зависит от `[user, login, logout, ready, selectedPlanId, ...]`. Когда `setSelectedPlanId(id)` вызывается, он записывает в localStorage, но `selectedPlanId` не меняется (так как `user` не изменился), и `useMemo` не пересчитывается.

## Goals / Non-Goals

**Goals:**
- Заменить вычисляемые значения на `useState` с инициализацией из `readTariff`
- При вызове `setSelectedPlanId` / `setCompletedPlanId` обновлять state + localStorage
- Убрать `ChatNotificationBadge` с дашборда

**Non-Goals:**
- Изменение API mock-аутентификации
- Изменение структуры страниц

## Decisions

### Решение: useState с инициализацией из readTariff
**Rationale:** `useState` позволяет реактивно обновлять значения. Инициализируем из `readTariff` при монтировании, обновляем через setters.

### Решение: убрать ChatNotificationBadge с дашборда
**Rationale:** На дашборде уже есть `DashboardChatButton`. `ChatNotificationBadge` в шапке избыточен — пользователь видит две кнопки чата.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| setState в useEffect для синхронизации при смене user | Добавить eslint-disable для react-hooks/set-state-in-effect |
| Дублирование localStorage + state | State — источник правды, localStorage — персистентность |

## Migration Plan

1. Заменить `selectedPlanId` / `completedPlanId` на `useState` в `mock-auth-context.tsx`
2. Обновить `setSelectedPlanId` и `setCompletedPlanId` для обновления state
3. Убрать `ChatNotificationBadge` из `dashboard/page.tsx`
4. Запустить `npm run lint` и `npm run test`

**Rollback:** откат 2 файлов.

## Open Questions

Нет.
