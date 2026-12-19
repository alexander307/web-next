## Tasks

### Главная страница: столбцы тарифа и роли

- [x] Добавить импорт `mockTariffs` из `src/mocks/users` в `src/app/page.tsx`.
- [x] Добавить столбец "Тариф" в `<TableHead>` таблицы тестовых пользователей.
- [x] Добавить столбец "Роль" в `<TableHead>` таблицы тестовых пользователей.
- [x] Добавить ячейки с `mockTariffs[user.id]` и `user.role || "user"` в каждую строку `<TableBody>`.

### Чат администратора

- [x] Добавить `sendAdminResponse` в `ChatContextValue` и `ChatProvider` в `src/lib/chat-context.tsx`.
- [x] Добавить `sendAdminResponse` в `useMemo` value и зависимости.
- [x] В `src/app/chat/page.tsx` добавить импорт `useMockAuth` и проверку `user?.role === "admin"`.
- [x] Добавить поле ввода и кнопку "Ответить от поддержки" для администраторов.
- [x] При отправке вызывать `sendAdminResponse(text)` вместо `sendMessage(text)`.

### Позиционирование кнопки чата

- [x] В `src/components/FloatingChatButton.tsx` изменить `z-index` с 1200 на 1000.
- [x] В `src/components/FloatingChatButton.tsx` изменить `bottom` с 24 на 80.
