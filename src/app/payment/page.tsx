"use client";

import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMockAuth } from "../../auth/mock-auth-context";

// Страница демонстрационной оплаты защищает поток и перенаправляет после таймера.
// The demo payment page protects the flow and redirects after a timer.
export default function PaymentPage() {
  const router = useRouter();
  const { user, ready } = useMockAuth();

  // Авторизованного пользователя ждёт демонстрационная задержка, гостя отправляет ко входу.
  // An authenticated user gets a demo delay, while a guest is sent to login.
  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    const timerId = window.setTimeout(() => {
      router.replace("/dashboard");
    }, 4_000);

    return () => window.clearTimeout(timerId);
  }, [ready, router, user]);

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
