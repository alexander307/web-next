# Proposal

## Why

В проекте 9 агентов, из которых 3 дублируют друг друга по функционалу (preflight-change-sweeper / commit-agent / opsx-change-tracker), а verification-agent описан как шаг миграции, но физически лежит как самостоятельный агент. Это создаёт путаницу, увеличивает количество файлов для поддержки и приводит к тому, что test-author существует, но не вызывается автоматически в цикле opsx.

## What Changes

- **Объединить** `preflight-change-sweeper` и `commit-agent` в единый `git-sweeper` с параметром `mode: preflight | commit`. Один алгоритм классификации, разная точка входа.
- **Удалить** `opsx-change-tracker` — функционал полностью покрывается `project-overview` + `git-sweeper`.
- **Удалить** `verification-agent` — это шаг миграции, а не самостоятельный агент. Логика верификации встраивается в `migration-agent` или используется `test-author`.
- **Перенести** `test-author` в цикл opsx — добавить в `operations.apply.guidance` в `config.yaml`.
- **Оставить вне цикла**: `migration-agent` (ситуативный, не каждый цикл), `api-type-syncer` (только при изменении бэкенда).
- Обновить `AGENTS.md`, `config.yaml`, `ABOUT.md`, `ABOUT_RU.md`.

## Capabilities

Этот change не меняет spec-уровень поведения приложения — это рефакторинг tooling и конфигурации. Устанавливается `skip_specs: true`.

## Impact

- Файлы: `.github/agents/` (добавление, удаление, переименование)
- Конфиг: `openspec/config.yaml` (обновление `operations.apply.guidance`)
- Документация: `AGENTS.md`, `ABOUT.md`, `ABOUT_RU.md`
- `.openspec.yaml` (добавление `skip_specs: true`)
