// Клиентская страница чата с поддержкой.
// Client support chat page.
"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  IconButton,
  Typography,
  Chip,
  InputAdornment,
  Container,
} from "@mui/material";
import { Send, Circle } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useMockAuth } from "../../auth/mock-auth-context";
import { useChat } from "../../lib/chat-context";

// Форматирует метку времени в стабильный формат HH:MM.
// Formats timestamp to stable HH:MM format (locale-independent).
function formatTime(timestamp: string): string {
  const d = new Date(timestamp);
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

export default function ChatPage() {
  // Получаем сессию и состояние чата.
  // Get session and chat state.
  const { user } = useMockAuth();
  const { messages, adminStatus, markAsRead, sendMessage, sendAdminResponse } = useChat();
  const router = useRouter();

  // Состояние ввода сообщения.
  // Message input state.
  const [inputValue, setInputValue] = useState("");

  // Состояние ввода ответа от поддержки.
  // Admin response input state.
  const [adminInputValue, setAdminInputValue] = useState("");

  // Определяем, что пользователь — администратор.
  // Check if the current user is an administrator.
  const isAdmin = user?.role === "admin";

  // Перенаправляем неавторизованных пользователей.
  // Redirect unauthenticated users.
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  // Помечаем все сообщения как прочитанные при входе на страницу.
  // Mark all messages as read on page entry.
  useEffect(() => {
    if (user) {
      markAsRead();
    }
  }, [user, markAsRead]);

  // Обработчик отправки сообщения.
  // Message send handler.
  const handleSend = async () => {
    if (!inputValue.trim()) return;
    await sendMessage(inputValue);
    setInputValue("");
  };

  // Обработчик нажатия Enter.
  // Enter key handler.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  // Обработчик отправки ответа от поддержки.
  // Admin response send handler.
  const handleAdminSend = async () => {
    if (!adminInputValue.trim()) return;
    await sendAdminResponse(adminInputValue);
    setAdminInputValue("");
  };

  // Обработчик нажатия Enter для ответа администратора.
  // Admin response Enter key handler.
  const handleAdminKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleAdminSend();
    }
  };

  // Если пользователь не авторизован — показываем загрузку.
  // If user is not authenticated — show loading.
  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: "center" }}>
        <Typography>Загрузка...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      {/* Заголовок чата со статусом администратора.
          Chat header with administrator status. */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Circle
              sx={{
                fontSize: 12,
                color: adminStatus.isAdminOnline ? "success.main" : "text.disabled",
              }}
            />
            <Typography variant="body2" color="text.secondary">
              {adminStatus.isAdminOnline ? "Администратор онлайн" : "Администратор оффлайн"}
            </Typography>
            {adminStatus.isAdminOnline && (
              <Chip label="Онлайн" size="small" color="success" variant="outlined" />
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Список сообщений.
          Message list. */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              maxHeight: 400,
              overflow: "auto",
              pr: 1,
            }}
          >
            {messages.map((msg) => (
              <Box
                key={msg.id}
                sx={{
                  display: "flex",
                  justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                }}
              >
                <Box
                  sx={{
                    maxWidth: "75%",
                    bgcolor: msg.sender === "user" ? "primary.main" : "grey.100",
                    color: msg.sender === "user" ? "#fff" : "text.primary",
                    borderRadius: 2,
                    px: 2,
                    py: 1,
                  }}
                >
                  <Typography variant="body2">{msg.text}</Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      textAlign: "right",
                      opacity: 0.7,
                      mt: 0.5,
                    }}
                  >
                    {formatTime(msg.timestamp)}
                    {!msg.isRead && msg.sender === "user" && " • Не прочитано"}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Поле ввода сообщения.
          Message input field. */}
      <Card>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Введите сообщение..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            variant="outlined"
            multiline
            maxRows={4}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleSend} disabled={!inputValue.trim()}>
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Поле ввода ответа от поддержки (только для администраторов).
          Support response input field (admin only). */}
      {isAdmin && (
        <Card sx={{ mt: 2, borderColor: "success.main", borderWidth: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" color="success.main" gutterBottom>
              Ответ от поддержки
            </Typography>
            <TextField
              fullWidth
              placeholder="Введите ответ..."
              value={adminInputValue}
              onChange={(e) => setAdminInputValue(e.target.value)}
              onKeyDown={handleAdminKeyDown}
              variant="outlined"
              multiline
              maxRows={4}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleAdminSend} disabled={!adminInputValue.trim()}>
                        <Send />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </CardContent>
        </Card>
      )}
    </Container>
  );
}
