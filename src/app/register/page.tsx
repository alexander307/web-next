"use client";

// Страница регистрации создаёт mock-аккаунт и сразу запускает сессию.
// The registration page creates a mock account and starts a session immediately.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import type { UserCreate } from "../../types/api";
import type { UserResponse } from "../../types/api";
import { useMockAuth } from "../../auth/mock-auth-context";
import { startBrowserMockWorker } from "../../mocks/startBrowserMockWorker";

type RegistrationFields = Pick<
  UserCreate,
  "login" | "email" | "first_name" | "last_name" | "password"
>;

const initialFields: RegistrationFields = {
  login: "",
  email: "",
  first_name: "",
  last_name: "",
  password: "",
};

// Проверяет, что ответ содержит полный профиль пользователя.
// Checks that the response contains a complete user profile.
function isUserResponse(value: unknown): value is UserResponse {
  if (!value || typeof value !== "object") return false;
  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "number" &&
    typeof user.login === "string" &&
    typeof user.email === "string" &&
    typeof user.first_name === "string" &&
    typeof user.last_name === "string" &&
    typeof user.is_active === "boolean" &&
    typeof user.created_at === "string" &&
    typeof user.updated_at === "string"
  );
}

// Преобразует коды ошибок регистрации в понятные сообщения формы.
// Converts registration error codes into readable form messages.
function registrationErrorMessage(error: unknown): string {
  if (!error || typeof error !== "object" || !("error" in error)) {
    return "Не удалось зарегистрироваться. Попробуйте позже.";
  }

  switch (error.error) {
    case "login_taken":
      return "Этот логин уже занят";
    case "email_taken":
      return "Этот email уже зарегистрирован";
    case "invalid_registration_data":
      return "Проверьте правильность заполнения полей";
    default:
      return "Не удалось зарегистрироваться. Попробуйте позже.";
  }
}

// Компонент регистрации валидирует поля, создаёт аккаунт и открывает профиль.
// The registration component validates fields, creates an account, and opens the profile.
export default function RegisterPage() {
  const router = useRouter();
  const { login: authenticate } = useMockAuth();
  const [fields, setFields] = useState(initialFields);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Проверяет данные формы и устанавливает авторизованную сессию после успеха.
  // Validates form data and establishes the authenticated session after success.
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const login = fields.login.trim();
    const email = fields.email.trim();
    const firstName = fields.first_name.trim();
    const lastName = fields.last_name.trim();
    if (!login || !email || !firstName || !lastName || !fields.password) {
      setError("Заполните все обязательные поля");
      return;
    }
    if (login.length > 64) {
      setError("Логин должен содержать не более 64 символов");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Введите корректный email");
      return;
    }
    if (firstName.length > 100 || lastName.length > 100) {
      setError("Имя и фамилия должны содержать не более 100 символов");
      return;
    }
    if (fields.password.length < 8 || fields.password.length > 255) {
      setError("Пароль должен содержать от 8 до 255 символов");
      return;
    }

    setLoading(true);
    try {
      await startBrowserMockWorker();

      const response = await fetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          login,
          email,
          first_name: firstName,
          last_name: lastName,
        }),
      });

      if (!response.ok) {
        const responseBody: unknown = await response.json();
        setError(registrationErrorMessage(responseBody));
        return;
      }

      const user: unknown = await response.json();
      if (!isUserResponse(user)) {
        setError("Сервер вернул некорректные данные пользователя");
        return;
      }
      authenticate(user);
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
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Регистрация
        </Typography>
        <Card>
          <CardContent>
            <form aria-label="registration form" onSubmit={handleSubmit} noValidate>
              <TextField
                fullWidth
                required
                label="Логин"
                value={fields.login}
                onChange={(event) =>
                  setFields((current) => ({ ...current, login: event.target.value }))
                }
                margin="normal"
                autoComplete="username"
                slotProps={{ htmlInput: { maxLength: 64 } }}
              />
              <TextField
                fullWidth
                required
                type="email"
                label="Email"
                value={fields.email}
                onChange={(event) =>
                  setFields((current) => ({ ...current, email: event.target.value }))
                }
                margin="normal"
                autoComplete="email"
              />
              <TextField
                fullWidth
                required
                label="Имя"
                value={fields.first_name}
                onChange={(event) =>
                  setFields((current) => ({
                    ...current,
                    first_name: event.target.value,
                  }))
                }
                margin="normal"
                autoComplete="given-name"
                slotProps={{ htmlInput: { maxLength: 100 } }}
              />
              <TextField
                fullWidth
                required
                label="Фамилия"
                value={fields.last_name}
                onChange={(event) =>
                  setFields((current) => ({
                    ...current,
                    last_name: event.target.value,
                  }))
                }
                margin="normal"
                autoComplete="family-name"
                slotProps={{ htmlInput: { maxLength: 100 } }}
              />
              <TextField
                fullWidth
                required
                type="password"
                label="Пароль"
                value={fields.password}
                onChange={(event) =>
                  setFields((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                margin="normal"
                autoComplete="new-password"
                slotProps={{ htmlInput: { minLength: 8, maxLength: 255 } }}
              />

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 3, mb: 2 }}
                disabled={loading}
              >
                {loading ? "Регистрация..." : "Зарегистрироваться"}
              </Button>
            </form>
            <Typography align="center">
              Уже есть аккаунт? <Link href="/login">Войти</Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
