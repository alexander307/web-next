# Tasks

## 1. Скрыть бейдж для неавторизованных

- [x] 1.1 Добавить `useMockAuth()` в `ChatNotificationBadge.tsx` и скрыть бейдж при `!user`, verify: бейдж не виден на неавторизованных страницах

## 2. Скрыть плавающую кнопку для неавторизованных

- [x] 2.1 Добавить `useMockAuth()` в `FloatingChatButton.tsx` и скрыть кнопку при `!user`, verify: кнопка не видна на неавторизованных страницах

## 3. Убрать дублирование бейджа из Layout.tsx

- [x] 3.1 Убрать `import ChatNotificationBadge` и `<ChatNotificationBadge />` из `src/components/Layout.tsx`, verify: бейдж остаётся в `src/app/layout.tsx`, не дублируется

## 4. Добавить кнопку чата на дашборд

- [x] 4.1 Создать `src/components/DashboardChatButton.tsx` — кнопка чата внизу страницы, verify: компонент рендерится с правильной стилизацией
- [x] 4.2 Добавить `<DashboardChatButton />` в `src/app/dashboard/page.tsx` в самый низ контента, verify: кнопка видна на дашборде для авторизованных

## 5. Верификация

- [x] 5.1 Запустить `npm run lint` и проверить что нет новых ошибок линтинга
- [ ] 5.2 Запустить `npm run test` и проверить что все тесты проходят

## Workflow follow-up

- Проверить артефакты через `openspec validate`
- Заархивировать change через `openspec archive` после успешной верификации
