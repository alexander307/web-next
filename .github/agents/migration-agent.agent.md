---
name: migration-agent
description: Агент для выполнения миграций проекта между технологическими стеками. Читает migrations/config.json, выполняет шаги миграции, сохраняет результаты в параллельные папки.
---

# Migration Agent

Агент для автоматической миграции проекта между технологическими стеками.

## Архитектура

```
project-root/
├── migrations/
│   └── config.json              ← настройки миграции
├── MIGRATIONS.md                ← трекер миграций
└── .github/
    └── agents/
        └── migration-agent.agent.md  ← этот файл
```

## Рабочий процесс

### 1. Инициализация

1. Прочитать `migrations/config.json` — получить список миграций и их настройки.
2. Найти миграцию по `id` (если указан) или взять первую с `status: "planned"`.
3. Проверить существование `source.path` (исходный проект).
4. Создать структуру `output.baseDir` для результатов миграции.

### 2. Выполнение шагов миграции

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

### 3. Обновление трекера

После выполнения каждого шага:
1. Обновить `MIGRATIONS.md` — отметить статус шага
2. Обновить `migrations/config.json` — отметить статус миграции и шага
3. Создать коммит (если запрошено пользователем)

## Правила

- **Никогда не изменять исходный проект** — все результаты в `output.baseDir`.
- **Шаги выполняются последовательно** — следующий шаг начинается только после успешного завершения предыдущего.
- **При ошибке шага** — остановить миграцию, сообщить об ошибке, не продолжать.
- **Агенты с bash-командами** — копировать без изменений (commit-agent, api-type-syncer, opsx-change-tracker).
- **Документация** — после завершения миграции обновить `ABOUT.md` / `ABOUT_RU.md` в целевом проекте.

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
```
