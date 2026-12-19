## Tasks

- [x] Добавить import `getUserTariff` из `src/mocks/account-store` в `src/app/dashboard/page.tsx`.
- [x] Добавить import `DashboardChatButton` в `src/app/dashboard/page.tsx`.
- [x] Добавить строку "Роль" после строки "Статус" с отображением `currentUser.role || "user"`.
- [x] Добавить строку "Тариф" после строки "Роль" с отображением `getUserTariff(currentUser.id) || "—"`.
- [x] Добавить компонент `<DashboardChatButton />` внизу страницы дашборда.
- [x] Удалить импорт и использование `ChatNotificationBadge` из `src/components/Layout.tsx`.
