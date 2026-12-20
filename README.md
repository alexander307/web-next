# Next.js App

Минимальное приложение на Next.js с App Router и TypeScript. Создано для демонстрации компетенций в резюме.

## Резюме

- [HH.ru — резюме](https://hh.ru/resume/3bf9acbfff0216f6e30039ed1f74746255364a?hhtmFrom=main)
- `public/resume/resume.pdf` — статичная ссылка на резюме (положите файл сюда)

## Разработка

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

### Мок-сервер

Для разработки с мокированными API-эндпоинтами:

```bash
npm run dev:mock
```

Мок-сервер на базе MSW перехватывает запросы в браузере и подменяет ответы моковыми данными. Стартовые моки: `GET /api/health`, `GET /api/mock/data`, `POST /api/mock/data`.
Для авторизации используются `POST /auth/login` и `POST /auth/register`. Войти можно по логину, email или телефону.

Страница `/register` требует логин, email, имя, фамилию и пароль (8–255 символов). Регистрация проверяет уникальность логина и email без учёта регистра. После регистрации и успешного входа пользователь попадает в `/dashboard`.

Созданные mock-аккаунты сохраняются в браузере в `localStorage` и остаются доступными после перезагрузки и выхода из учётной записи. Это только демонстрационная авторизация: данные, включая пароли, хранятся на клиенте и не подходят для production.

## UI-библиотека

Проект использует [MUI v6](https://mui.com/) — набор React-компонентов с TypeScript-типизацией и встроенной доступностью.

### Использование

```tsx
import { Button, Card, Typography } from "@mui/material";
```

### Кастомизация темы

Тема определена в `src/components/MuiThemeProvider.tsx` через `createTheme`. Измените параметры `palette`, `typography` и другие для адаптации под дизайн-систему.

## Структура страниц

Проект использует общий `Layout` (`src/components/Layout.tsx`) для всех страниц:

- **Header** — логотип и ссылка «Тарифы», ссылки «Регистрация» и «Вход» для гостя или ссылка на профиль с иконкой и кнопка «Выйти» для авторизованного пользователя.
- **Footer** — ссылка на страницу «Контакты», иконки соцсетей (Telegram, VK) с tooltip при наведении.

### Страница входа

Страница `/login` — форма авторизации с полем, которое принимает логин, email или телефон + пароль.

### Страница тарифов и демонстрационная оплата

Публичная страница `/pricing` показывает три демонстрационных тарифа с заглушками цен и списками возможностей. Авторизованный пользователь может выбрать тариф; общая кнопка «Оплатить» справа под карточками появляется после выбора и ведёт на `/payment`. Гостю показывается одна кнопка «Войти для оплаты», ведущая на `/login`.

Страница `/payment` доступна только авторизованным пользователям: она показывает индикатор загрузки 4 секунды, затем перенаправляет на `/dashboard`. Оплата демонстрационная — реальное списание не выполняется, подписка не создаётся и не сохраняется.

## Используемые технологии

- **Frontend:** Next.js 16, React 19, TypeScript, MUI v6
- **Тесты:** Vitest 4, Playwright, React Testing Library
- **Мок-сервер:** MSW (Mock Service Worker)
- **Управление:** OpenSpec, npm, Git, ESLint

## Тестовые пользователи

Данные для тестирования страницы входа (моки в `src/mocks/users.ts`):

| # | Логин | Email | Телефон | Пароль |
|---|---|---|---|---|
| 1 | `ivan_petrov` | `ivan@example.com` | `+7 (999) 111-11-11` | `password123` |
| 2 | `maria_sidorova` | `maria@example.com` | `+7 (999) 222-22-22` | `password123` |
| 3 | `alexey_ivanov` | `alexey@example.com` | `+7 (999) 333-33-33` | `password123` |

**Как войти:** введите любой логин, email или телефон из таблицы + пароль `password123`.

## Проверки и production

```bash
npm run lint
npm run build
npm start
```

## Тесты

```bash
npm run test          # линтер → unit → docs → E2E
npm run test:unit     # модульные тесты (React Testing Library + jsdom)
npm run test:docs     # документационные проверки
npm run test:e2e      # браузерные E2E-тесты (Chromium, production-сборка)
```

Модульные тесты используют React Testing Library для проверки React-компонентов MUI в среде jsdom.

Перед первым запуском E2E-тестов установите браузер:

```bash
npx playwright install chromium
```

## CI/CD

Автоматический деплой на production-сервер при push в `main` или `master`.

### Архитектура

```
GitHub (push) → GitHub Actions → GHCR (Docker image) → SSH → Server → Docker Compose → Caddy → Next.js
```

**Стек:**
- **Frontend:** Next.js 16.5.0, React 19, MUI 9, TypeScript
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`)
- **Registry:** GHCR (`ghcr.io/alexander307/web-next`)
- **Container:** Docker CE + Docker Compose
- **Reverse-proxy:** Caddy 2 (авто-SSL от Let's Encrypt)
- **Домен:** `parsik.space` (A-запись на 162.141.93.226)

### Как работает

1. Push в `main`/`master` запускает GitHub Actions
2. Собирается Docker-образ из `Dockerfile` (multi-stage build, Node 20)
3. Образ пушится в GHCR (`ghcr.io/alexander307/web-next:<sha>`)
4. GitHub Actions подключается к серверу по SSH
5. Docker Compose подтягивает новый образ и перезапускает контейнер
6. Caddy выдаёт HTTPS через Let's Encrypt

### Настройка

**GitHub Secrets (Repository settings → Secrets and variables → Actions):**

| Secret | Описание |
|--------|----------|
| `SERVER_HOST` | IP-адрес сервера (например, `162.141.93.226`) |
| `SERVER_USER` | Пользователь для SSH-подключения |
| `SERVER_SSH_KEY` | Приватный SSH-ключ ED25519 для доступа к серверу |
| `GHCR_PAT` | Classic PAT с scopes `repo` + `write:packages` |

**Сервер:**
- Docker Compose конфиг: `/opt/web-next/docker-compose.yml`
- Caddyfile: `/opt/web-next/Caddyfile`
- Nginx отключён — Caddy занимает порты 80/443

### Ручной деплой

Если автоматический деплой не сработал:

```bash
# Собрать и запушить образ
docker build -t ghcr.io/alexander307/web-next:latest .
docker push ghcr.io/alexander307/web-next:latest

# Деплой на сервер
ssh gigacode@162.141.93.226 "cd /opt/web-next && docker compose pull && docker compose up -d"
```
