# Proposal

## Why

Плавающая кнопка чата (`FloatingChatButton`, `bottom: 80px, right: 24px, z-index: 1000`) перекрывает иконки контактов в подвале. Подвал использует `<Container maxWidth="xl">`, который растягивается на всю ширину xl-контейнера (~1200px). Иконки соцсетей прижаты вправо и оказываются под кнопкой чата.

## What Changes

- Подвал (`Layout.tsx`) использует `<Container maxWidth="lg">` вместо `maxWidth="xl"` — ограничивает ширину контента.
- Контакты в подвале центрируются: `justifyContent: "center"`, убрана правая колонка с соцсетями.
- Соцсети переносятся в правую часть центрированного блока.

## Capabilities

Нет новых возможностей — исправление UI.

### Modified Capabilities

Нет изменений требований.

## Impact

- `src/components/Layout.tsx` — изменение Container maxWidth и justifyContent футера.
