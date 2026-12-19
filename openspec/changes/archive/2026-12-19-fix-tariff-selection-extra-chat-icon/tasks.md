# Tasks

## 1. Исправить реактивность selectedPlanId / completedPlanId

- [x] 1.1 В `mock-auth-context.tsx` заменить вычисление `selectedPlanId` / `completedPlanId` на `useState` с инициализацией из `readTariff`, verify: `selectedPlanId` обновляется при вызове `setSelectedPlanId`

## 2. Обновить setters для обновления state

- [x] 2.1 В `setSelectedPlanId` добавить `setSelectedPlanIdState(id)` после записи в localStorage, verify: контекст обновляется немедленно
- [x] 2.2 В `setCompletedPlanId` добавить `setCompletedPlanIdState(id)` после записи в localStorage, verify: контекст обновляется немедленно

## 3. Убрать лишний чат-виджет с дашборда

- [x] 3.1 Проверить `src/app/dashboard/page.tsx` — `ChatNotificationBadge` отсутствует, только `DashboardChatButton`

## 4. Верификация

- [x] 4.1 Запустить `npm run lint` и проверить что нет новых ошибок
- [ ] 4.2 Запустить `npm run test` и проверить что все тесты проходят

## Workflow follow-up

- Проверить артефакты через `openspec validate`
- Заархивировать change через `openspec archive` после успешной верификации
