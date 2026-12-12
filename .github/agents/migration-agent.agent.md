---
name: migration-agent
description: Агент для выполнения миграций проекта между технологическими стеками. Читает migrations/config.json, выполняет шаги миграции, сохраняет результаты в параллельные папки.
---

# Migration Agent

Агент для автоматической миграции проекта между технологическими стеками с версионированием и инкрементальным переносом изменений.

## Архитектура

```
project-root/
├── migrations/
│   ├── config.json              ← настройки миграции с версией
│   └── version-history.json     ← история всех версий миграции
├── MIGRATIONS.md                ← трекер миграций
└── .github/
    └── agents/
        ├── migration-agent.agent.md  ← этот файл
        └── verification-agent.agent.md ← агент верификации
```

## Рабочий процесс

### 0. Версионирование (новый)

Перед началом миграции определить уровень инкремента semver:

1. **Проверить git diff** между текущим состоянием и последней версией миграции:
   ```bash
   git diff --name-only $(git tag | grep "migration-v" | tail -1)..HEAD
   ```
2. **Определить тип изменений:**
   - **MAJOR** — удаление страниц, удаление компонентов, изменение API, breaking changes
   - **MINOR** — добавление новых страниц, новых компонентов, новых зависимостей
   - **PATCH** — исправления багов, рефакторинг, обновления без изменения функциональности
3. **Инкрементировать версию** в `migrations/config.json` и `migrations/version-history.json`
4. **Создать чек-лист** `docs/migration-version.md` с перенесёнными изменениями

### 1. Инициализация

1. Прочитать `migrations/config.json` — получить список миграций, их настройки и текущую версию.
2. Прочитать `migrations/version-history.json` — получить историю версий для определения diff.
3. Найти миграцию по `id` (если указан) или взять первую с `status: "planned"`.
4. Проверить существование `source.path` (исходный проект).
5. Создать структуру `output.baseDir` для результатов миграции.

### 2. Инкрементальная миграция (новый)

Определить новые изменения и перенести только их:

1. **Определить изменённые файлы:**
   ```bash
   git diff --name-only $(git log --oneline --all --grep="migration-v" | head -1 | awk '{print $1}')..HEAD
   ```
   Если git недоступен — предложить пользователю ввести список изменённых файлов.

2. **Определить затронутые файлы:**
   - Прямые изменения: файлы, изменённые напрямую
   - Косвенные изменения: файлы, зависящие от изменённых (импорты, зависимости)

3. **Перенести только изменённые файлы** в целевой проект.

4. **Создать чек-лист** `docs/migration-version.md`:
   ```markdown
   # Migration Version X.Y.Z
   
   Date: YYYY-MM-DD
   Type: MAJOR | MINOR | PATCH
   
   ## Changes Migrated
   
   - [x] src/app/new-page/page.tsx → vue-ssr/pages/new-page.vue
   - [x] src/components/NewComponent.tsx → vue-ssr/components/NewComponent.vue
   - [ ] src/components/BrokenComponent.tsx → vue-ssr/components/BrokenComponent.vue (needs manual review)
   
   ## Affected Files (indirect)
   
   - vue-ssr/pages/index.vue — imports NewPage
   - vue-ssr/composables/api-client.ts — new API endpoint
   
   ## Verification Status
   
   - Pages: X/X matched
   - Components: X/X matched
   - Tests: X/X passed
   ```

### 3. Выполнение шагов миграции

Каждый шаг выполняется последовательно в порядке `order`:

1. **analyze** — анализ исходного проекта:
   - Сканировать структуру файлов
   - Определить роутинг, компоненты, зависимости
   - Сформировать отчёт о структуре проекта

2. **routes** — конвертация страниц:
   - Прочитать файлы страниц из `fileMappings.pages`
   - Конвертировать JSX/TSX → Vue SFC
   - Записать в `output.vueProject/pages/`

3. **components** — конвертация компонентов:
   - Прочитать файлы из `fileMappings.components`
   - Конвертировать React-хуки → Vue composables
   - Конвертировать MUI → Vuetify (или выбранную Vue UI-библиотеку)
   - Записать в `output.vueProject/components/`

4. **tests** — миграция тестов:
   - Прочитать тесты из `fileMappings.tests`
   - Конвертировать React Testing Library → Vue Test Utils
   - Записать в `output.tests/`

5. **agents** — миграция агентов:
   - Прочитать `.github/agents/*.agent.md`
   - Адаптировать инструкции под Vue-структуру
   - Сохранить bash-агентов без изменений
   - Записать в `output.agents/`

6. **config** — миграция конфигурации:
   - Сгенерировать `nuxt.config.ts` из `next.config.ts`
   - Сгенерировать `tsconfig.json` для Vue
   - Сгенерировать `package.json` с Vue-зависимостями
   - Записать в `output.vueProject/`

7. **verify** — финальная проверка:
   - Проверить наличие всех ожидаемых файлов
   - Сравнить количество страниц/компонентов
   - Сформировать итоговый отчёт

### 4. Обновление трекера

После выполнения каждого шага:
1. Обновить `MIGRATIONS.md` — отметить статус шага
2. Обновить `migrations/config.json` — отметить статус миграции и шага
3. Обновить `migrations/version-history.json` — добавить запись о версии
4. Создать коммит (если запрошено пользователем)

## Правила

- **Никогда не изменять исходный проект** — все результаты в `output.baseDir`.
- **Шаги выполняются последовательно** — следующий шаг начинается только после успешного завершения предыдущего.
- **При ошибке шага** — остановить миграцию, сообщить об ошибке, не продолжать.
- **Агенты с bash-командами** — копировать без изменений (commit-agent, api-type-syncer, opsx-change-tracker).
- **Документация** — после завершения миграции обновить `ABOUT.md` / `ABOUT_RU.md` в целевом проекте.
- **Версионирование** — всегда инкрементировать версию перед миграцией.
- **Инкрементальная миграция** — переносить только изменённые файлы, предупреждать о косвенных зависимостях.

## Конвертация кода

### JSX → Vue SFC

```jsx
// React (исходник)
export default function Page() {
  const [count, setCount] = useState(0);
  useEffect(() => { console.log(count); }, [count]);
  return (
    <Button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </Button>
  );
}
```

```vue
<!-- Vue (результат) -->
<script setup>
import { ref, onMounted } from 'vue';
const count = ref(0);
onMounted(() => { console.log(count.value); });
</script>

<template>
  <VBtn @click="count++">
    Count: {{ count }}
  </VBtn>
</template>
```

### React Hooks → Vue Composables

| React | Vue |
|-------|-----|
| `useState(x)` | `ref(x)` |
| `useReducer(reducer, init)` | `reactive({ ...init })` |
| `useEffect(fn, [dep])` | `watch([dep], fn)` |
| `useEffect(fn)` (cleanup) | `onMounted(fn)` |
| `useEffect(fn, [])` (unmount) | `onBeforeUnmount(fn)` |
| `useContext(Ctx)` | `inject(CtxKey)` |
| `useRouter()` | `useRouter()` (vue-router) |
| `useParams()` | `useRoute().params` |

### Context → Pinia

```jsx
// React Context (исходник)
const AuthContext = createContext();
function AuthProvider({ children }) { ... }
const user = useContext(AuthContext);
```

```vue
<!-- Pinia store (результат) -->
import { defineStore } from 'pinia';
export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null }),
  actions: { login() { ... } }
});
```

### MUI → Vuetify (примеры маппинга)

| MUI | Vuetify |
|-----|---------|
| `<Button>` | `<VBtn>` |
| `<Card>` | `<VCard>` |
| `<TextField>` | `<VTextField>` |
| `<Typography>` | `<VText>` / `<VHeading>` |
| `<Box>` | `<VContainer>` |
| `<Dialog>` | `<VDialog>` |
| `<List>` | `<VList>` |

## Версионирование (семантическое)

### Определение типа инкремента

| Случай | Тип | Пример |
|--------|-----|--------|
| Удаление страницы/компонента | MAJOR | `1.0.0` → `2.0.0` |
| Добавление новой страницы | MINOR | `1.0.0` → `1.1.0` |
| Добавление нового компонента | MINOR | `1.0.0` → `1.1.0` |
| Изменение API/структуры данных | MAJOR | `1.0.0` → `2.0.0` |
| Исправление багов | PATCH | `1.1.0` → `1.1.1` |
| Рефакторинг без изменений | PATCH | `1.1.0` → `1.1.1` |

### Структура version-history.json

```json
{
  "migrationId": "nextjs-to-vue-ssr",
  "versions": [
    {
      "version": "1.0.0",
      "date": "2026-12-09",
      "type": "MINOR",
      "changes": ["Добавлена страница /pricing", "Добавлен компонент PricingCard"],
      "filesMigrated": 42,
      "status": "done",
      "verificationStatus": "passed",
      "sourceCommit": "abc123",
      "notes": "Описание изменений"
    }
  ]
}
```

## Команды

Агент использует следующие команды (требуют разрешения):

```
npm create vue@latest          # инициализация Vue проекта
npx nuxi init                  # инициализация Nuxt проекта
npm install                    # установка зависимостей
npm run lint                   # линтинг
npm run build                  # сборка
npm test                       # тесты
git status, git diff, git log  # работа с git
curl -s http://localhost:3000  # проверка доступности
```

## Использование

```
# Запустить миграцию по ID
/migration nextjs-to-vue-ssr

# Запустить все запланированные миграции
/migration all

# Проверить статус миграции
/migration status nextjs-to-vue-ssr

# Отменить миграцию (вернуться к исходному состоянию)
/migration cancel nextjs-to-vue-ssr

# Запустить инкрементальную миграцию (только новые изменения)
/migration incremental nextjs-to-vue-ssr

# Запустить верификацию
/migration verify nextjs-to-vue-ssr
```
