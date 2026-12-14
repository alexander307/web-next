// Клиентский компонент бейджа уведомлений чата.
// Client chat notification badge component.
"use client";

import { Badge, IconButton, Tooltip } from "@mui/material";
import { ChatOutlined } from "@mui/icons-material";
import Link from "next/link";
import { useChat } from "@/lib/chat-context";


// Бейдж уведомлений чата — отображает количество непрочитанных сообщений.
// Chat notification badge — shows unread message count.
export default function ChatNotificationBadge() {
  // Получаем сообщения из контекста чата.
  // Get messages from chat context.
  const { messages, ready } = useChat();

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
        component={Link}
        href="/chat"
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
