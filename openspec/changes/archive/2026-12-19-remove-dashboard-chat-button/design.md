# Design

## Context

На странице дашборда (`src/app/dashboard/page.tsx`) рендерится компонент `DashboardChatButton`, который показывает кнопку чата внизу контента. Глобальный Layout (`src/app/layout.tsx`) уже рендерит `FloatingChatButton` — фиксированную кнопку в правом нижнем углу, видимую на всех страницах.

## Goals / Non-Goals

**Goals:**
- Убрать дублирующую кнопку чата с дашборда
- Сохранить `FloatingChatButton` как единственный способ быстрого доступа к чату

**Non-Goals:**
- Изменение `FloatingChatButton`
- Добавление новых способов навигации в чат

## Decisions

1. **Удалить `DashboardChatButton.tsx` полностью** — компонент больше не нужен, дублирует `FloatingChatButton`.
2. **Удалить импорт и использование из `dashboard/page.tsx`** — минимальное изменение, без влияния на остальной код.

## Risks / Trade-offs

- [Пользователи дашборда теряли бы кнопку чата внизу контента] — **Mitigation**: `FloatingChatButton` фиксирован и всегда виден, независимо от прокрутки.
