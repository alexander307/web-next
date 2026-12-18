import { Fab, Tooltip } from "@mui/material";
import { ChatOutlined } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useMockAuth } from "@/auth/mock-auth-context";


// Кнопка чата для страницы дашборда — размещается внизу контента.
// Chat button for dashboard page — placed at the bottom of content.
export default function DashboardChatButton() {
  const router = useRouter();
  const { user } = useMockAuth();

  // Скрываем кнопку для неавторизованных пользователей.
  // Hide button for unauthenticated users.
  if (!user) {
    return null;
  }

  return (
    <Tooltip title="Чат с поддержкой">
      <Fab
        color="primary"
        onClick={() => router.push("/chat")}
        sx={{
          position: "relative",
          marginBottom: 4,
          marginLeft: "auto",
          marginRight: "auto",
          display: "block",
        }}
      >
        <ChatOutlined />
      </Fab>
    </Tooltip>
  );
}
