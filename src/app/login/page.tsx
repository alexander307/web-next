// Страница входа в приложение.
// Login page for the application.
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Container,
  Box,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useMockAuth } from "../../auth/mock-auth-context";
import { startBrowserMockWorker } from "../../mocks/startBrowserMockWorker";

// Страница входа — форма с полем логин/email/телефон и паролем.
// Login page — form with login/email/phone and password fields.
export default function LoginPage() {
  const router = useRouter();
  const { login } = useMockAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Обработка отправки формы входа.
  // Handle login form submission.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Валидация полей.
    // Field validation.
    if (!identifier.trim()) {
      setError("Введите логин, email или телефон");
      return;
    }
    if (!password.trim()) {
      setError("Введите пароль");
      return;
    }
    if (password.length < 8) {
      setError("Пароль должен содержать минимум 8 символов");
      return;
    }

    setLoading(true);

    try {
      await startBrowserMockWorker();

      // Имитация запроса к API.
      // Simulate API request.
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });

      if (!response.ok) {
        setError("Неверный логин или пароль");
        return;
      }

      const user = await response.json();
      login(user);

      // Успешный вход — переход в личный кабинет.
      // Successful login — open the user profile.
      router.push("/dashboard");
    } catch {
      setError("Не удалось связаться с сервером. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        {/* Заголовок страницы входа.
            Page title for login. */}
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Вход
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 3 }}>
          Введите логин, email или телефон и пароль
        </Typography>

        {/* Карточка с формой входа.
            Card with login form. */}
        <Card>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {/* Поле логин/email/телефон.
                  Login/email/phone field. */}
              <TextField
                fullWidth
                label="Логин / Email / Телефон"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                margin="normal"
                autoComplete="username"
                autoFocus
              />

              {/* Поле пароля с кнопкой показа.
                  Password field with show/hide button. */}
              <TextField
                fullWidth
                label="Пароль"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                margin="normal"
                autoComplete="current-password"
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              {/* Сообщение об ошибке.
                  Error message. */}
              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}

              {/* Кнопка входа.
                  Login button. */}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3, mb: 2 }}
                disabled={loading}
              >
                {loading ? "Вход..." : "Войти"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
