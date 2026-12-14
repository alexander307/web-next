# Design

## Context

Проект использует Next.js 16, React 19, MUI v6. Есть страница входа `/login`, регистрация `/register`, личный кабинет `/dashboard`. Авторизованные пользователи видят в хидере ссылку на профиль. Нужно добавить систему чата с поддержкой.

## Decisions

- **Плавающая кнопка** — компонент `FloatingChatButton` в правом нижнем углу с `position: fixed`. Использует MUI `Fab` (Floating Action Button) с иконкой `ChatOutlined`. Появляется с анимацией `slideInUp`.
- **Страница `/chat`** — клиентский компонент. Использует `Box` с `display: flex`, `flexDirection: column`. Список сообщений — `Box` с `flexGrow: 1` и `overflow: auto`. Поле ввода — `Box` с `TextField` и кнопкой отправки.
- **Бейдж уведомлений** — компонент `ChatNotificationBadge` в хидере, рядом с иконкой сообщений. Использует MUI `Badge` с `BadgeContent` и `color: error` для непрочитанных.
- **Mock-данные** — сообщения хранятся в `src/mocks/chat.ts`. MSW-хендлеры для `GET /api/chat/messages` и `POST /api/chat/messages`.
- **Состояние чата** — `useChat` hook в `src/lib/chat-context.tsx` для управления сообщениями и статусом администратора.
- **Аутентификация** — чат доступен только авторизованным пользователям. Неавторизованные перенаправляются на `/login`.

## Architecture

```
src/
├── app/
│   ├── chat/
│   │   └── page.tsx              # Страница чата
│   └── layout.tsx                # Обновить: обернуть в ChatProvider
├── components/
│   ├── Layout.tsx                # Обновить: добавить ChatNotificationBadge
│   ├── FloatingChatButton.tsx    # Плавающая кнопка чата
│   └── ChatNotificationBadge.tsx # Бейдж уведомлений
├── lib/
│   └── chat-context.tsx          # Контекст чата (сообщения, статус)
├── mocks/
│   ├── chat.ts                   # Моковые сообщения
│   └── handlers.ts               # Обновить: добавить чат-хендлеры
└── types/
    └── api.ts                    # Обновить: добавить ChatMessage, ChatStatus
```

## Migration Plan

1. Создать типы API для чата (`ChatMessage`, `ChatStatus`) в `src/types/api.ts`.
2. Создать моковые данные чата в `src/mocks/chat.ts`.
3. Обновить `src/mocks/handlers.ts` — добавить MSW-хендлеры для `/api/chat/*`.
4. Создать `src/lib/chat-context.tsx` — контекст чата с `useChat` hook.
5. Обновить `src/app/layout.tsx` — обернуть приложение в `ChatProvider`.
6. Создать `src/components/ChatNotificationBadge.tsx` — бейдж уведомлений.
7. Обновить `src/components/Layout.tsx` — добавить бейдж в хидер.
8. Создать `src/components/FloatingChatButton.tsx` — плавающая кнопка.
9. Создать `src/app/chat/page.tsx` — страница чата.
10. Запустить `npm run lint` и `npm run build`.
