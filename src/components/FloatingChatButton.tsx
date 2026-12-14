// Клиентский компонент плавающей кнопки чата.
// Client floating chat button component.
"use client";

import { Fab, Tooltip } from "@mui/material";
import { ChatOutlined } from "@mui/icons-material";
import Link from "next/link";
import { keyframes } from "@mui/material/styles";

// Анимация появления кнопки снизу.
// Slide-in animation from bottom.
const slideInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Плавающая кнопка чата — фиксированная в правом нижнем углу.
// Floating chat button — fixed in the bottom-right corner.
export default function FloatingChatButton() {
  return (
    <Tooltip title="Чат с поддержкой">
      <Fab
        component={Link}
        href="/chat"
        color="primary"
        aria-label="Чат с поддержкой"
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 1200,
          animation: `${slideInUp} 0.3s ease-out`,
        }}
      >
        <ChatOutlined />
      </Fab>
    </Tooltip>
  );
}
