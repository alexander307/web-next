## Tasks

- [x] Создать подкомпонент `PaymentSearchParams` внутри `src/app/payment/page.tsx`, который использует `useSearchParams()` и возвращает `planId`.
- [x] Обернуть `<PaymentSearchParams>` в `<Suspense fallback={...}>` в `PaymentPage`.
- [x] Передать `planId` из `PaymentSearchParams` в `PaymentPage` через props.
- [x] Убедиться, что `useEffect` с таймером корректно работает с асинхронным `planId`.
