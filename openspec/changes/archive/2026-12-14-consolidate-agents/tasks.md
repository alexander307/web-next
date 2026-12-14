# Tasks

## 1. Создать объединённого git-sweeper

- [x] 1.1 Создать `.github/agents/git-sweeper.agent.md` с двумя режимами (preflight / commit) и verify-шагом, вызывающим project-overview
- [x] 1.2 Удалить `.github/agents/preflight-change-sweeper.agent.md`
- [x] 1.3 Удалить `.github/agents/commit-agent.agent.md`
- [x] 1.4 Удалить `.github/agents/opsx-change-tracker.agent.md`

## 2. Удалить verification-agent

- [x] 2.1 Удалить `.github/agents/verification-agent.agent.md`

## 3. Обновить конфигурацию opsx

- [x] 3.1 Обновить `AGENTS.md` — заменить 9 описаний на 6, обновить workflow-секцию
- [x] 3.2 Обновить `openspec/config.yaml` — добавить test-author в `operations.apply.guidance`, убрать opsx-change-tracker
- [x] 3.3 Обновить `ABOUT.md` — обновить секцию Agents (6 агентов вместо 9)
- [x] 3.4 Обновить `ABOUT_RU.md` — обновить секцию Агенты

## 4. Верификация

- [x] 4.1 Запустить `npm run lint` и убедиться, что lint проходит
- [x] 4.2 Запустить `openspec validate` и убедиться, что валидация проходит
- [x] 4.3 Проверить, что список агентов в `ABOUT.md` / `ABOUT_RU.md` совпадает с фактическим содержимым `.github/agents/`
