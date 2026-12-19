"use client";

import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useMockAuth } from "../../auth/mock-auth-context";
import { isPlanValid } from "../../data/pricingPlans";

// Чтение параметра plan из URL — обёрнуто в Suspense.
// Reading plan parameter from URL — wrapped in Suspense.
function PaymentSearchParams({ children }: { children: (planId: string | null) => React.ReactNode }) {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");
  const planId = (plan && isPlanValid(plan)) ? plan : null;
  return <>{children(planId)}</>;
}

// Страница демонстрационной оплаты защищает поток и перенаправляет после таймера.
// The demo payment page protects the flow and redirects after a timer.
export default function PaymentPage() {
  const router = useRouter();
  const { user, ready, selectedPlanId, setCompletedPlanId } = useMockAuth();

  return (
    <Suspense fallback={null}>
      <PaymentSearchParams>
        {(urlPlanId) => (
          <PaymentPageInner urlPlanId={urlPlanId} />
        )}
      </PaymentSearchParams>
    </Suspense>
  );
}

// Внутренняя логика страницы оплаты.
// Inner payment page logic.
function PaymentPageInner({ urlPlanId }: { urlPlanId: string | null }) {
  const router = useRouter();
  const { user, ready, selectedPlanId, setCompletedPlanId } = useMockAuth();

  // Определяем выбранный тариф: из URL или из контекста.
  // Determine selected plan: from URL or from context.
  const planId = (() => {
    if (urlPlanId && isPlanValid(urlPlanId)) return urlPlanId;
    if (selectedPlanId && isPlanValid(selectedPlanId)) return selectedPlanId;
    return null;
  })();

  // Авторизованного пользователя ждёт демонстрационная задержка, гостя отправляет ко входу.
  // An authenticated user gets a demo delay, while a guest is sent to login.
  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    const timerId = window.setTimeout(() => {
      // Завершаем тариф только если он был выбран.
      // Complete the plan only if one was selected.
      if (planId) {
        setCompletedPlanId(planId);
      }
      router.replace("/dashboard");
    }, 4_000);

    return () => window.clearTimeout(timerId);
  }, [ready, router, user, planId, setCompletedPlanId]);

  if (!ready || !user) return null;

  return (
    <Container maxWidth="sm">
      <Box
        role="status"
        aria-live="polite"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          mt: 8,
          mb: 4,
        }}
      >
        <CircularProgress aria-label="Демонстрационная оплата" />
        <Typography variant="h5" component="h1">
          Демонстрационная оплата
        </Typography>
      </Box>
    </Container>
  );
}
