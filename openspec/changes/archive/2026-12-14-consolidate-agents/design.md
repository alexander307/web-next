# Design

## Context

В проекте 9 агентов в `.github/agents/`:

| Агент | Вызов | Назначение |
|-------|-------|-----------|
| `preflight-change-sweeper` | цикл, начало | Сканирует git status, предлагает коммиты изменений вне цикла |
| `commit-agent` | цикл, конец | Создаёт коммит с автогенерированным сообщением |
| `opsx-change-tracker` | цикл, конец | Обновляет ABOUT.md при изменениях вне цикла |
| `bilingual-comments` | цикл, после apply | Добавляет двуязычные комментарии |
| `project-overview` | цикл, propose/apply/archive | Обновляет ABOUT.md / ABOUT_RU.md |
| `migration-agent` | вне цикла | Миграция между стеками |
| `verification-agent` | вне цикла | Верификация после миграции |
| `api-type-syncer` | вне цикла | Синхронизация типов с бэкендом |
| `test-author` | вне цикла | Создание тестов |

Проблемы:
1. `preflight-change-sweeper` и `commit-agent` используют одинаковую логику классификации файлов — разница только в точке входа
2. `opsx-change-tracker` и `project-overview` оба обновляют ABOUT.md — дублирование
3. `verification-agent` описан как шаг `migration-agent`, но физически самостоятелен
4. `test-author` существует, но не вызывается автоматически

## Goals / Non-Goals

**Goals:**
- Уменьшить количество агентов с 9 до 6
- Устранить дублирование логики
- Перенести test-author в цикл opsx
- Сохранить четкое разделение: автоматические (в цикле) vs ситуативные (вне цикла)

**Non-Goals:**
- Изменение логики существующих агентов (только объединение/удаление)
- Добавление новых агентов
- Изменение application code

## Decisions

### Решение 1: Объединить preflight-change-sweeper + commit-agent → git-sweeper

**Почему:** Оба агента выполняют один и тот же алгоритм: сканируют `git status`, классифицируют файлы по группам (config, types, docs, tests, UI, other), предлагают коммиты. Разница только в контексте вызова:
- preflight: "изменения вне цикла opsx", пропускает openspec/
- commit: "изменения внутри цикла", обрабатывает всё

**Как:** Один агент `git-sweeper.agent.md` с параметром `mode: preflight | commit`. Алгоритм классификации общий, точки входа разные.

### Решение 2: Удалить opsx-change-tracker

**Почему:** `opsx-change-tracker` сканирует `git status` и обновляет ABOUT.md. `project-overview` делает то же самое, но глубже — сканирует `src/app/`, `src/components/`, `package.json`. После `preflight-change-sweeper` → `opsx-change-tracker` → `project-overview` — ABOUT.md обновляется дважды разными агентами.

**Как:** Удалить файл `opsx-change-tracker.agent.md`. Обновить `preflight-change-sweeper` (теперь `git-sweeper`) чтобы после коммита вызывал `project-overview` вместо `opsx-change-tracker`.

### Решение 3: Удалить verification-agent

**Почему:** `verification-agent` описан как шаг `verify` в `migration-agent`, но физически лежит как самостоятельный агент в той же папке. Никто не вызывает `verification-agent` напрямую — он часть workflow миграции.

**Как:** Удалить файл `verification-agent.agent.md`. Логика верификации либо встраивается в `migration-agent`, либо используется `test-author` для создания тестов миграции.

### Решение 4: Перенести test-author в цикл opsx

**Почему:** `test-author` существует, описан, но нигде не вызывается автоматически. `bilingual-comments` и `project-overview` вызываются автоматически — создаёт дисбаланс: код коммитится без тестов.

**Как:** Добавить `test-author` в `operations.apply.guidance` в `config.yaml`.

### Решение 5: Оставить migration-agent и api-type-syncer вне цикла

**Почему:** Миграции редкие, не каждый цикл требует миграции стека. API-типы меняются только при изменении бэкенда. Автоматический запуск лишний work.

## Risks / Trade-offs

| Риск | Митигация |
|------|-----------|
| Потеря контекста при объединении двух агентов | `git-sweeper` сохраняет два режима с разными правилами пропуска |
| `test-author` может замедлить цикл opsx | Тесты могут быть опциональными (empty set для unit tests допустим) |
| Удаление `verification-agent` ломает существующие ссылки | Проверить, что нигде нет прямых вызовов — агент описан как часть migration-agent |

## Migration Plan

1. Создать `git-sweeper.agent.md` (объединённый)
2. Обновить `AGENTS.md` — заменить 9 описаний на 6
3. Обновить `config.yaml` — добавить test-author в apply.guidance, убрать opsx-change-tracker
4. Обновить `ABOUT.md` / `ABOUT_RU.md` — список агентов
5. Удалить файлы: `opsx-change-tracker.agent.md`, `verification-agent.agent.md`, `preflight-change-sweeper.agent.md`, `commit-agent.agent.md`
6. Запустить `npm run lint`

## Open Questions

Нет.
