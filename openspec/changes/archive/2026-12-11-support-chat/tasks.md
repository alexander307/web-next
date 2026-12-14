# Tasks

## 1. Типы и моковые данные

- [ ] 1.1 Добавить `ChatMessage` и `ChatStatus` в `src/types/api.ts` — интерфейс сообщения (id, sender, text, timestamp, isRead) и статус (isAdminOnline, lastSeen) и verify: `tsc --noEmit` проходит без ошибок типов
- [ ] 1.2 Создать `src/mocks/chat.ts` — массив моковых сообщений (5-7 сообщений с разными отправителями) и статус администратора и verify: `cat src/mocks/chat.ts` показывает корректную структуру данных
- [ ] 1.3 Обновить `src/mocks/handlers.ts` — добавить MSW-хендлеры `GET /api/chat/messages` и `POST /api/chat/messages` и verify: MSW возвращает моковые данные при запросе

## 2. Контекст чата

- [ ] 2.1 Создать `src/lib/chat-context.tsx` — контекст с `useChat` hook, управляющий состоянием сообщений, статусом администратора и функциями markAsRead/sendMessage и verify: компонент `ChatProvider` рендерится и предоставляет значения через `useChat`
- [ ] 2.2 Обновить `src/app/layout.tsx` — обернуть приложение в `ChatProvider` и verify: `useChat` доступен во всех дочерних компонентах

## 3. Бейдж уведомлений

- [ ] 3.1 Создать `src/components/ChatNotificationBadge.tsx` — компонент с MUI `Badge`, отображает количество непрочитанных сообщений, цвет `error` при > 0 и verify: компонент рендерится с правильным бейджем и нулевым/ненулевым счетчиком
- [ ] 3.2 Обновить `src/components/Layout.tsx` — добавить иконку сообщений с бейджем в AppBar (рядом с текущими кнопками) и verify: бейдж отображается в хидере и показывает корректное количество

## 4. Плавающая кнопка чата

- [ ] 4.1 Создать `src/components/FloatingChatButton.tsx` — MUI `Fab` с иконкой `ChatOutlined`, позиция `fixed` в правом нижнем углу, анимация `slideInUp` при монтировании и verify: кнопка видна в правом нижнем углу и кликабельна
- [ ] 4.2 Добавить кнопку в `src/app/layout.tsx` — рендерить `FloatingChatButton` в root layout и verify: кнопка отображается на всех страницах

## 5. Страница чата

- [ ] 5.1 Создать `src/app/chat/page.tsx` — клиентский компонент с интерфейсом чата: список сообщений (прокрутка), поле ввода + кнопка отправки, индикатор статуса администратора и verify: страница рендерится, сообщения отображаются, поле ввода работает
- [ ] 5.2 Добавить защиту от неавторизованного доступа — редирект на `/login` если пользователь не авторизован и verify: неавторизованный пользователь перенаправляется на `/login`
- [ ] 5.3 Реализовать отправку сообщений — функция `sendMessage` через `useChat` hook и verify: отправленное сообщение появляется в списке

## 6. Верификация

- [x] 6.1 Запустить `npm run lint` и verify: 0 ошибок в `src/`
- [x] 6.2 Запустить `npm run build` и verify: сборка проходит без ошибок
- [x] 6.3 Протестировать полный цикл: авторизация → открытие чата → просмотр сообщений → отправка сообщения и verify: весь поток работает корректно

## Workflow follow-up

- Invoke `.github/agents/bilingual-comments.agent.md` after implementation.
- Invoke `.github/agents/project-overview.agent.md` to update ABOUT.md / ABOUT_RU.md.
- Archive the change after implementation is verified.
