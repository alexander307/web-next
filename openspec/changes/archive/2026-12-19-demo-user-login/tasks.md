## Tasks

- [x] Добавить импорт `useMockAuth` и `useRouter` в `src/app/page.tsx`.
- [x] Добавить `onClick` обработчик на `<TableRow>`: если `user.is_active`, вызвать `login(user)` и `router.push('/dashboard')`.
- [x] Добавить `sx` пропс на `<TableRow>`: `cursor: 'pointer'`, `&:hover: { backgroundColor: 'action.hover' }`.
- [x] Добавить `sx` пропс на неактивных пользователей: `opacity: 0.5`, `cursor: 'default'`, без `onClick`.
