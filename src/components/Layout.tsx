// Общий layout для всех страниц приложения.
// Common layout for all application pages.
"use client";

import type { ReactNode } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  Typography,
  Tooltip,
  IconButton,
  Link as MuiLink,
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MenuBookOutlined,
  PersonOutlineOutlined,
  Telegram,
} from "@mui/icons-material";
import { useMockAuth } from "../auth/mock-auth-context";
import ChatNotificationBadge from "./ChatNotificationBadge";

// Иконка ВКонтакте — кастомная SVG, так как в @mui/icons-material нет VK.
// VKontakte icon — custom SVG, as VK is not in @mui/icons-material.
function VKIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.69 17.123h-1.741c-.66 0-.838-.526-2.107-1.796-1.036-1.01-1.49-1.135-1.741-1.135-.356 0-.458.102-.458.593v1.641c0 .424-.135.678-1.253.678-1.846 0-3.89-1.12-5.339-3.202-2.17-3.042-2.763-5.32-2.763-5.788 0-.254.102-.491.593-.491h1.741c.44 0 .61.203.78.678.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.575 2.151-3.575.119-.254.322-.491.763-.491h1.741c.525 0 .644.27.525.643-.22 1.019-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z" />
    </svg>
  );
}

// Общий layout — обёртка с AppBar (Header), Content и Footer.
// Common layout — wrapper with AppBar (Header), Content and Footer.
export default function AppLayout({ children }: { children: ReactNode }) {
  // Состояние mock-сессии управляет кнопками входа, профиля и выхода.
  // Mock session state controls sign-in, profile, and sign-out buttons.
  const { user, logout, ready } = useMockAuth();
  const router = useRouter();

  // Показываем заглушку до определения auth-состояния — предотвращает SSR mismatch.
  // Show placeholder until auth state is determined — prevents SSR mismatch.
  if (!ready) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <AppBar position="static" sx={{ background: "#fff" }}>
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  textDecoration: "none",
                }}
              >
                <MenuBookOutlined sx={{ fontSize: 28, color: "#1976d2" }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: "text.primary" }}>
                  Next.js App
                </Typography>
              </Link>
            </Toolbar>
          </Container>
        </AppBar>
        <Box component="main" sx={{ flexGrow: 1 }}>
          {children}
        </Box>
        <Box component="footer" sx={{ background: "#f5f5f5", padding: "24px 0" }}>
          <Container maxWidth="xl">
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Link href="/contacts" style={{ color: "inherit", textDecoration: "none" }}>
                Контакты
              </Link>
            </Box>
          </Container>
        </Box>
      </Box>
    );
  }

  // Завершает mock-сессию и переводит пользователя на страницу входа.
  // Ends the mock session and redirects the user to the login page.
  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  // Показывает ФИО в шапке или резервный логин, если имён нет.
  // Shows the full name in the header or falls back to the login.
  const displayName = user
    ? user.first_name.trim() && user.last_name.trim()
      ? [user.first_name, user.middle_name, user.last_name]
          .filter((name) => name?.trim())
          .join(" ")
      : user.login
    : "";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Шапка — логотип слева, кнопки авторизации справа.
          Header — logo on the left, auth buttons on the right. */}
      <AppBar position="static" sx={{ background: "#fff" }}>
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              flexWrap: { xs: "wrap", sm: "nowrap" },
              rowGap: { xs: 1, sm: 0 },
            }}
          >
            {/* Логотип — кликабельный, ведёт на главную.
                Logo — clickable, links to home. */}
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                transition: "opacity 0.2s",
                textDecoration: "none",
              }}
            >
              <MenuBookOutlined sx={{ fontSize: 28, color: "#1976d2" }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: "text.primary" }}>
                Next.js App
              </Typography>
            </Link>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* Бейдж уведомлений чата — виден всем авторизованным пользователям.
                  Chat notification badge — visible to all authenticated users. */}
              <ChatNotificationBadge />
              <MuiLink
                component={Link}
                href="/pricing"
                underline="none"
                color="primary"
                sx={{ whiteSpace: "nowrap" }}
              >
                Тарифы
              </MuiLink>
              {user ? (
                <>
                  <MuiLink
                    component={Link}
                    href="/dashboard"
                    underline="none"
                    color="primary"
                    aria-label={displayName}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <PersonOutlineOutlined aria-hidden="true" />
                    {displayName}
                  </MuiLink>
                  <Button variant="text" color="primary" onClick={handleLogout}>
                    Выйти
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="contained" color="primary" component={Link} href="/register">
                    Регистрация
                  </Button>
                  <Button variant="outlined" color="primary" component={Link} href="/login">
                    Вход
                  </Button>
                </>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Контент страницы.
          Page content. */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      {/* Подвал — контакты слева, соцсети справа.
          Footer — contacts on the left, social media on the right. */}
      <Box
        component="footer"
        sx={{
          background: "#f5f5f5",
          padding: "24px 0",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Link href="/contacts" style={{ color: "inherit", textDecoration: "none" }}>
              Контакты
            </Link>
            <Box sx={{ display: "flex", gap: 3 }}>
              <Tooltip title="Telegram">
                <IconButton component={Link} href="https://web.telegram.org/k/#@smithy_alex" target="_blank" rel="noopener noreferrer">
                  <Telegram sx={{ fontSize: 22, color: "#1976d2" }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="ВКонтакте">
                <IconButton>
                  <VKIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
