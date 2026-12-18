// Клиентский компонент бейджа уведомлений чата.
// Client chat notification badge component.
"use client";

import { Badge, IconButton, Tooltip } from "@mui/material";
import { ChatOutlined } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useChat } from "@/lib/chat-context";
import { useMockAuth } from "@/auth/mock-auth-context";


// Бейдж уведомлений чата — отображает количество непрочитанных сообщений.
// Chat notification badge — shows unread message count.
export default function ChatNotificationBadge() {
  const router = useRouter();
  const { messages, ready } = useChat();
  const { user } = useMockAuth();

  // Скрываем бейдж для неавторизованных пользователей.
  // Hide badge for unauthenticated users.
  if (!user) {
    return null;
  }

  // Не рендерим бейдж до загрузки данных — предотвращает SSR mismatch.
  // Don't render badge until data is loaded — prevents SSR mismatch.
  if (!ready) {
    return (
      <IconButton size="small" sx={{ color: "text.primary" }}>
        <ChatOutlined sx={{ fontSize: 22 }} />
      </IconButton>
    );
  }

  // Считаем непрочитанные сообщения.
  // Count unread messages.
  const unreadCount = messages.filter((msg) => !msg.isRead).length;

  return (
    <Tooltip title={unreadCount > 0 ? `Новые сообщения (${unreadCount})` : "Чат с поддержкой"}>
      <IconButton
        onClick={() => router.push("/chat")}
        size="small"
        sx={{ color: "text.primary" }}
      >
        <Badge
          badgeContent={unreadCount > 99 ? "99+" : unreadCount}
          color="error"
          invisible={unreadCount === 0}
          sx={{ "& .MuiBadge-badge": { fontSize: 0.7, width: 18, height: 18 } }}
        >
          <ChatOutlined sx={{ fontSize: 22 }} />
        </Badge>
      </IconButton>
    </Tooltip>
  );
}
