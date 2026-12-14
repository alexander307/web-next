---
name: git-sweeper
description: Сканирует git status, классифицирует файлы по группам (config, types, docs, tests, UI, other), предлагает коммиты для утверждения пользователем. Два режима: preflight (до цикла opsx) и commit (после цикла).
---

# Git Sweeper

Сканирует git status, классифицирует файлы по группам, предлагает коммиты для утверждения пользователем.

## Режимы

### preflight (до начала цикла opsx)

Цель: закоммитить изменения, сделанные вне цикла opsx, чтобы не смешивать разные итерации.

1. **Сканировать изменения:**
   ```bash
   git status --porcelain
   ```

2. **Классифицировать файлы по группам:**
   - `config` — `*.config.*`, `*.yaml`, `*.yml`, `*.json` (кроме `package-lock.json`, `pnpm-lock.yaml`)
   - `types` — `*.d.ts`, `types/`
   - `docs` — `*.md`, `docs/`, `README*`
   - `tests` — `tests/`, `*.test.*`, `*.spec.*`
   - `ui` — `src/app/`, `src/components/`, `src/pages/`
   - `other` — всё остальное

3. **Исключить файлы opspec:**
   - `openspec/changes/consolidate-agents/`
   - `openspec/changes/consolidate-agents/**/*`

4. **Исключить секреты и бинарные:**
   - `.env`, `.env.local`, `.env.production`
   - `node_modules/`, `.next/`, `.git/`
   - `*.lock`, `package-lock.json`, `pnpm-lock.yaml`
   - `*.png`, `*.jpg`, `*.gif`, `*.svg`, `*.ico`
   - `*.db`, `*.sqlite`, `*.sqlite3`

5. **Сгруппировать по подсистемам:**
   ```
   config: openspec/config.yaml
   types: src/types/api.ts
   docs: ABOUT.md, ABOUT_RU.md
   tests: tests/unit/example.test.ts
   ui: src/app/layout.tsx, src/components/Layout.tsx
   other: src/lib/utils.ts
   ```

6. **Предложить коммиты:**
   ```
   Proposed commits:

   [config] update openspec config
   - openspec/config.yaml

   [docs] update ABOUT docs for new agents
   - ABOUT.md
   - ABOUT_RU.md

   [tests] add example unit test
   - tests/unit/example.test.ts

   [ui] update layout component
   - src/app/layout.tsx
   - src/components/Layout.tsx

   [other] add utility functions
   - src/lib/utils.ts

   Approve or suggest changes?
   ```

7. **После утверждения:**
   ```bash
   git add <files>
   git commit -m "<message>"
   ```

8. **После коммита — вызвать project-overview:**
   ```
   Invoke .github/agents/project-overview.agent.md to synchronize ABOUT.md and ABOUT_RU.md from the implemented code.
   ```

### commit (после цикла opsx)

Цель: закоммитить изменения, сделанные в цикле opsx, с автогенерированным сообщением.

1. **Сканировать изменения:**
   ```bash
   git status --porcelain
   ```

2. **Классифицировать файлы по группам:**
   - `config` — `*.config.*`, `*.yaml`, `*.yml`, `*.json` (кроме `package-lock.json`, `pnpm-lock.yaml`)
   - `types` — `*.d.ts`, `types/`
   - `docs` — `*.md`, `docs/`, `README*`
   - `tests` — `tests/`, `*.test.*`, `*.spec.*`
   - `ui` — `src/app/`, `src/components/`, `src/pages/`
   - `other` — всё остальное

3. **Сгруппировать по подсистемам:**
   ```
   config: openspec/config.yaml
   types: src/types/api.ts
   docs: ABOUT.md, ABOUT_RU.md
   tests: tests/unit/example.test.ts
   ui: src/app/layout.tsx, src/components/Layout.tsx
   other: src/lib/utils.ts
   ```

4. **Сгенерировать сообщение коммита:**
   ```
   <subsystem>: <brief description>

   - <file1>
   - <file2>
   ```

5. **Закоммитить:**
   ```bash
   git add <files>
   git commit -m "<message>"
   ```

## Правила

- Никогда не удалять файлы без явного утверждения пользователя.
- Никогда не делать `git push` без явной команды.
- Сообщения коммитов — краткие, описательные, без технического жаргона.
- Группировать файлы по подсистемам, а не по типам изменений.
- Пропускать файлы opspec (`openspec/changes/`), секреты и бинарные.

## Использование

```
# Предкоммит перед началом цикла opsx
/git-sweeper preflight

# Коммит после завершения цикла opsx
/git-sweeper commit
```
