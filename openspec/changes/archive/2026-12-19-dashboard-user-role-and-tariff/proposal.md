## Why

Дашборд показывает только базовые поля пользователя. Администраторам и пользователям нужна видимость роли и текущего тарифа.

## What changes

- В таблице дашборда добавляются строки "Роль" и "Тариф".
- Тариф берётся из `getUserTariff()` в `account-store`.
- Роли берутся из поля `role` пользователя (по умолчанию `"user"`).
- На дашборд добавляется кнопка чата (`DashboardChatButton`).
- Из Layout удаляется `ChatNotificationBadge` (перенесён на дашборд).

## Impact

- `src/app/dashboard/page.tsx` — добавление двух строк в таблицу, импорты `getUserTariff` и `DashboardChatButton`.
- `src/components/Layout.tsx` — удаление импорта и использования `ChatNotificationBadge`.
