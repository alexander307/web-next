# Proposal

## Why

На странице дашборда рендерятся две кнопки чата с поддержкой: глобальная `FloatingChatButton` (из Layout, фиксированная в правом нижнем углу) и дублирующая `DashboardChatButton` (внизу контента). Это создаёт визуальный шум и путает пользователя.

## What Changes

- Удалить компонент `<DashboardChatButton />` из `src/app/dashboard/page.tsx`.
- Удалить импорт `DashboardChatButton` из `src/app/dashboard/page.tsx`.
- Компонент `DashboardChatButton.tsx` удалить как неиспользуемый.

## Capabilities

### New Capabilities

Нет новых возможностей — только удаление дублирующего UI-элемента.

### Modified Capabilities

Нет изменений требований — поведение системы не меняется, `FloatingChatButton` продолжает обеспечивать доступ к чату на всех страницах.

## Impact

- `src/app/dashboard/page.tsx` — удаление импорта и использования `DashboardChatButton`.
- `src/components/DashboardChatButton.tsx` — удаление файла.
