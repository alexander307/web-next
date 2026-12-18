# Design

## Context

Проект использует Next.js 16 с App Router. Авторизация управляется через `MockAuthProvider` в корневом layout. Компоненты `ChatNotificationBadge` и `FloatingChatButton` не имеют доступа к контексту авторизации и всегда рендерятся.

## Goals / Non-Goals

**Goals:**
- Скрыть бейдж и плавающую кнопку для неавторизованных
- Добавить кнопку чата на страницу дашборда
- Не менять логику чата и контекста

**Non-Goals:**
- Изменение `/chat` страницы
- Изменение логики `ChatProvider`
- Реальная интеграция с backend (всё на MSW)

## Decisions

### Решение: использовать `useMockAuth()` для проверки авторизации
**Rationale:** Проект использует `MockAuthProvider` для управления сессией. Компоненты уже используют `useMockAuth()` для других целей (например, `Layout.tsx`). Это единый источник правды.

### Решение: скрыть через условный рендеринг
**Rationale:** Простое условие `if (!user) return null` в компонентах. Не требует изменения архитектуры.

### Решение: кнопка на дашборде — отдельный компонент
**Rationale:** Чистый код, не смешиваем логику плавающей кнопки и дашборд-кнопки. Компонент `DashboardChatButton` внутри `src/components/`.

### Решение: убрать ChatNotificationBadge из Layout.tsx
**Rationale:** Бейдж уже есть в `src/app/layout.tsx` (через ChatNotificationBadge). Уберём дублирование из Layout.tsx.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| `useMockAuth()` может возвращать undefined при SSR | Проверка `user` в клиентском компоненте, null-safe |
| Кнопка на дашборде может конфликтовать с footer | Разместить перед footer, в main контенте |
| Дублирование кнопки (плавающая + дашборд) для авторизованных | Плавающая кнопка видна на всех страницах, дашборд-кнопка — только на дашборде. Пользователь выбирает сам |

## Migration Plan

1. Изменить `ChatNotificationBadge.tsx` — добавить проверку `useMockAuth`
2. Изменить `FloatingChatButton.tsx` — добавить проверку `useMockAuth`
3. Создать `DashboardChatButton.tsx` — кнопка для дашборда
4. Добавить `DashboardChatButton` в `src/app/dashboard/page.tsx`
5. Убрать `ChatNotificationBadge` из `src/components/Layout.tsx`
6. Запустить `npm run test`

**Rollback:** откат 5 файлов.

## Open Questions

Нет.
