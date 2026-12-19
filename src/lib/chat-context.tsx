// Клиентский контекст чата поддержки.
// Client support chat context.
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ChatMessage, ChatAdminStatus } from "../types/api";

interface ChatContextValue {
  // Список сообщений чата.
  // Chat message list.
  messages: ChatMessage[];
  // Статус администратора.
  // Administrator status.
  adminStatus: ChatAdminStatus;
  // Данные загружены (для SSR-гидрации).
  // Data loaded flag (for SSR hydration).
  ready: boolean;
  // Помечает все сообщения как прочитанные.
  // Marks all messages as read.
  markAsRead: () => void;
  // Отправляет новое сообщение.
  // Sends a new message.
  sendMessage: (text: string) => Promise<void>;
  // Отправляет ответ от имени поддержки.
  // Sends an admin response on behalf of support.
  sendAdminResponse: (text: string) => Promise<void>;
  // Загружает сообщения и статус при инициализации.
  // Loads messages and status on initialization.
  loadMessages: () => Promise<void>;
}

const ChatContext = createContext<ChatContextValue | null>(null);

// Провайдер чата — управляет состоянием сообщений и статусом.
// Chat provider — manages message state and status.
export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [adminStatus, setAdminStatus] = useState<ChatAdminStatus>({
    isAdminOnline: false,
    lastSeen: "",
  });

  // Загружает сообщения и статус администратора через MSW.
  // Loads messages and admin status via MSW.
  const loadMessages = useCallback(async () => {
    try {
      const [messagesRes, statusRes] = await Promise.all([
        fetch("/api/chat/messages"),
        fetch("/api/chat/status"),
      ]);
      if (messagesRes.ok) {
        const data = (await messagesRes.json()) as ChatMessage[];
        setMessages(data);
      }
      if (statusRes.ok) {
        const data = (await statusRes.json()) as ChatAdminStatus;
        setAdminStatus(data);
      }
    } catch {
      // Игнорируем ошибки — MSW может быть недоступен во время SSR.
      // Ignore errors — MSW may be unavailable during SSR.
    }
  }, []);

  // Помечает все сообщения как прочитанные.
  // Marks all messages as read.
  const markAsRead = useCallback(() => {
    setMessages((prev) => prev.map((msg) => ({ ...msg, isRead: true })));
  }, []);

  // Отправляет сообщение через MSW и получает ответ администратора.
  // Sends message via MSW and receives an admin response.
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;
    try {
      const res = await fetch("/api/chat/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const newMsgs = (await res.json()) as ChatMessage[];
        setMessages((prev) => [...prev, ...newMsgs]);
      }
    } catch {
      // Игнорируем ошибки — MSW может быть недоступен.
      // Ignore errors — MSW may be unavailable.
    }
  }, []);

  // Отправляет ответ от имени поддержки через MSW.
  // Sends an admin response via MSW.
  const sendAdminResponse = useCallback(async (text: string) => {
    if (!text.trim()) return;
    try {
      const res = await fetch("/api/chat/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, sender: "admin" }),
      });
      if (res.ok) {
        const newMsgs = (await res.json()) as ChatMessage[];
        setMessages((prev) => [...prev, ...newMsgs]);
      }
    } catch {
      // Игнорируем ошибки — MSW может быть недоступен.
      // Ignore errors — MSW may be unavailable.
    }
  }, []);

  // Загружаем сообщения при монтировании.
  // Load messages on mount.
  const loadedRef = useRef(false);
  useEffect(() => {
    if (!loadedRef.current) {
      loadedRef.current = true;
      void loadMessages();
    }
  }, [loadMessages]);

  // Флаг готовности — данные загружены.
  // Ready flag — data has been loaded.
  const ready = loadedRef.current;

  const value = useMemo(
    () => ({ messages, adminStatus, ready, markAsRead, sendMessage, sendAdminResponse, loadMessages }),
    [messages, adminStatus, ready, markAsRead, sendMessage, sendAdminResponse, loadMessages]
  );

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

// Хук для использования контекста чата.
// Hook for using chat context.
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within ChatProvider");
  }
  return context;
}
