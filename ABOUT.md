# Project overview

Next.js application with App Router, TypeScript, MUI v6, and OpenSpec-based development workflow.

## Pages

- `/` — developer portfolio/resume page with links to the resume, a table of mock users and passwords, a technology list, a database-project block, a similar-projects block for Angular, Vue, and Svelte, and a Backend block listing upcoming PHP Laravel, PHP Symphony, NodeJS, Python, and Java projects.
- `/register` — registration form for login, email, first name, last name, and password. It validates required fields and lengths, submits `POST /auth/register`, rejects duplicate login/email values, creates a mock account, establishes the authenticated session, and redirects to `/dashboard` after success.
- `/login` — login form accepting a login, email, or phone and password. It validates required fields and password length, submits `POST /auth/login`, displays an error for invalid credentials, and redirects to `/dashboard` after success.
- `/pricing` — public page with three demo tariff cards. One shared CTA is placed below the cards: guests see «Войти для оплаты», while signed-in users see «Оплатить» after selecting a plan. Selection is held only in page memory.
- `/payment` — protected mock-only payment page. Signed-in users see a loader for 4 seconds, then are redirected to `/dashboard`; guests are redirected to `/login`. No real charge is made and no subscription is saved.
- `/chat` — protected support chat page. Displays admin online/offline status, a scrollable message list with read indicators, and a message input with send button and Enter key support. Unauthenticated users are redirected to `/login`. All messages are marked as read on page entry.
- `/dashboard` — protected account page that redirects unauthenticated users to `/login`. It displays the heading "здесь будет личный кабинет пользователя" and the authenticated mock user's profile fields.

## Main blocks

- Root layout — provides document metadata, MUI ThemeProvider, non-blocking browser MSW startup, mock authentication context, and the shared `AppLayout`. Login and registration requests wait for MSW readiness before sending.
- Global styles — minimal base styling; MUI CssBaseline covers most settings.
- Common layout — shared `Layout` component with a logo, a `/pricing` tariff link, a chat notification badge in the header, registration/login or authenticated profile/logout controls, and a footer with a contacts link and social icons (Telegram, VKontakte).
- Database projects — a separate homepage card links «База данных» to https://github.com/alexander307/db.
- Similar projects — the homepage card lists Angular, Vue, and Svelte project placeholders.
- Backend projects — the homepage lists PHP Laravel, PHP Symphony, NodeJS, Python, and Java, each marked «Скоро» without a link.
- Authenticated header — when signed in, a plain text link with a person icon leads to `/dashboard`; its accessible name is the user's full name when both name fields are present, or the login as a fallback. Logout clears the session and navigates to `/login`.
- Pricing page — shows three demo tariff cards with placeholder pricing and feature lists. One shared CTA is below the cards: «Войти для оплаты» for guests, or «Оплатить» for an authenticated user after plan selection. Selection is kept in component state only, with no persistence.
- Payment page — a protected mock flow with a loading indicator for 4 seconds followed by a redirect to `/dashboard`; it does not charge the user or create/save a subscription.
- Mock authentication — `MockAuthProvider` restores a validated mock user from `localStorage` under `mock-auth-user`, supports login/logout, and exposes the session to the layout and dashboard.
- Mock account persistence — registered accounts are stored in `localStorage` under `mock-accounts-v1`, while the active mock session is stored under `mock-auth-user`. Registration and login use the combined built-in and persisted account catalog.
- Mock server — MSW intercepts `POST /auth/register`, `POST /auth/login`, `GET/POST /api/chat/messages`, `GET /api/chat/status`, and other local demo requests in the browser. Route rendering does not wait for worker startup; login and registration requests wait for its shared startup promise. Login matches a mock user's login, email, or phone and password.
- UI library — MUI v6 provides ready-made components (Button, Card, Typography, TextField, etc.) with TypeScript support and built-in accessibility.
- User mocks — `src/mocks/users.ts` contains 3 test users with profile data (including an admin role) for login and dashboard rendering. All users share password `password123`.
- Chat system — `src/lib/chat-context.tsx` provides `ChatProvider` with message list, admin status, send, and read-marking. `src/components/FloatingChatButton.tsx` renders a FAB in the bottom-right corner linking to `/chat`. `src/components/ChatNotificationBadge.tsx` shows unread message count in the header. `src/mocks/chat.ts` provides MSW handlers for chat endpoints.
- API types — `src/types/api.ts` generated from OpenAPI spec; includes UserCreate, UserUpdate, UserPatch, UserResponse, validation errors, and endpoint types.
- API client — `src/lib/api-client.ts` provides typed functions for all API endpoints.
- Unit testing — React Testing Library + jsdom for testing MUI components; configured via Vitest with `tests/unit/`.

## Docker

- Dockerfile — multi-stage build with `dev` and `production` targets based on `node:20-slim`. Dev target runs `npm run dev` with hot-reload via volume mounts. Production target runs `npm run start` with a pre-built Next.js binary.
- Docker mock mode — set `DOCKER_MOCK=1` during `docker build --target production` to embed MSW handlers into the production bundle. Without the flag, the production image runs against the real API.
- `.dockerignore` — excludes `node_modules`, `.git`, `.next`, `tests`, `.env.local`, and other non-essential files from the Docker context.
- `docker-compose.yml` — defines a single `app` service building the `dev` target, exposing port 3000, with volume mounts for hot-reload. Run with `docker compose up --build`.

## Agents

- `git-sweeper` — unified agent combining preflight and commit modes; runs at the beginning and end of each opsx iteration to detect and commit uncommitted changes, skips opspec artifacts and secrets, proposes commits for user approval, and calls project-overview after preflight commits.
- `bilingual-comments` — adds and updates bilingual (Russian/English) comments in changed source files after each OpenSpec iteration without modifying application logic.
- `test-author` — creates and updates tests based on implemented code and OpenSpec criteria without modifying application source code.
- `project-overview` — keeps this project overview synchronized with implemented routes and major application blocks.
- `migration-agent` — automates project migration between technology stacks with versioning and incremental change transfer; reads migrations/config.json, executes migration steps, and saves results to parallel output directories; does not modify the source project.
- `api-type-syncer` — checks API availability at `127.0.0.1:8000` and updates TypeScript types in `src/types/api.ts` from the live OpenAPI spec; stops on the first error and reports the root cause; does not modify application logic.
