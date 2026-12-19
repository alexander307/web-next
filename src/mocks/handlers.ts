// Обработчики моков для имитации API-эндпоинтов.
// Mock handlers for simulating API endpoints.
import { http, HttpResponse } from "msw";
import { createMockAccount, getAllMockAccounts } from "./account-store";
import type { UserCreate } from "../types/api";
import { mockChatMessages, mockAdminStatus, getRandomAdminResponse } from "./chat";

// Возвращает статус здоровья приложения.
// Returns the application health status.
export const healthHandler = http.get("/api/health", () => {
  return HttpResponse.json({ status: "ok" });
});

// Возвращает пустой список элементов.
// Returns an empty items list.
export const getMockDataHandler = http.get("/api/mock/data", () => {
  return HttpResponse.json({ items: [] });
});

// Создаёт новый элемент и возвращает его ID.
// Creates a new item and returns its ID.
export const createMockDataHandler = http.post("/api/mock/data", async ({ request }) => {
  const body = await request.json().catch(() => ({} as Record<string, unknown>));
  return HttpResponse.json({ id: "1", ...(body as Record<string, unknown>) });
});

// Имитация входа пользователя по логину/email/телефону.
// Simulates user login by username/email/phone.
export const loginHandler = http.post("/auth/login", async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new HttpResponse(null, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return new HttpResponse(null, { status: 400 });
  }
  const { identifier, password } = body as Record<string, unknown>;

  if (typeof identifier !== "string" || typeof password !== "string") {
    return new HttpResponse(null, { status: 400 });
  }
  const normalizedIdentifier = identifier.trim();
  if (!normalizedIdentifier || !password) {
    return new HttpResponse(null, { status: 400 });
  }

  // Поиск пользователя по логину, email или телефону.
  // Find user by login, email, or phone.
  const account = getAllMockAccounts(window.localStorage).find(
    ({ user }) =>
      user.login.trim().toLowerCase() === normalizedIdentifier.toLowerCase() ||
      user.email.trim().toLowerCase() === normalizedIdentifier.toLowerCase() ||
      user.phone?.trim() === normalizedIdentifier
  );

  // Проверка пароля.
  // Password verification.
  if (!account || !account.user.is_active || account.password !== password) {
    return new HttpResponse(null, { status: 401 });
  }

  // Успешный вход — возвращаем данные пользователя.
  // Successful login — return user data.
  return HttpResponse.json(account.user);
});

// Создаёт mock-аккаунт с уникальными логином и email.
// Creates a mock account with a unique login and email.
export const registerHandler = http.post("/auth/register", async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new HttpResponse(null, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return new HttpResponse(null, { status: 400 });
  }

  const input = body as Partial<UserCreate>;
  const login = input.login?.trim();
  const email = input.email?.trim();
  const firstName = input.first_name?.trim();
  const lastName = input.last_name?.trim();
  const password = input.password;
  const validEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !login ||
    login.length > 64 ||
    !validEmail ||
    !firstName ||
    firstName.length > 100 ||
    !lastName ||
    lastName.length > 100 ||
    !password ||
    password.length < 8 ||
    password.length > 255
  ) {
    return HttpResponse.json({ error: "invalid_registration_data" }, { status: 400 });
  }

  const userInput: UserCreate = {
    ...input,
    login,
    email,
    first_name: firstName,
    last_name: lastName,
    password,
  };
  const result = createMockAccount(userInput, window.localStorage);
  if (!result.success) {
    return HttpResponse.json({ error: result.reason }, { status: 409 });
  }

  return HttpResponse.json(result.account.user, { status: 201 });
});

// Получает моковые сообщения чата.
// Returns mock chat messages.
export const getChatMessagesHandler = http.get("/api/chat/messages", () => {
  return HttpResponse.json(mockChatMessages);
});

// Получает статус администратора.
// Returns administrator status.
export const getChatStatusHandler = http.get("/api/chat/status", () => {
  return HttpResponse.json(mockAdminStatus);
});

// Отправляет новое сообщение в чат и возвращает ответ администратора.
// Sends a new chat message and returns an admin response.
export const sendChatMessageHandler = http.post("/api/chat/messages", async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new HttpResponse(null, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return new HttpResponse(null, { status: 400 });
  }
  const { text, sender } = body as Record<string, unknown>;
  if (typeof text !== "string" || !text.trim()) {
    return HttpResponse.json({ error: "invalid_message" }, { status: 400 });
  }

  // Если отправляет администратор — создаём только сообщение поддержки.
  // If sent by admin — create only the support message.
  if (sender === "admin") {
    const adminMessage = {
      id: mockChatMessages.length + 1,
      text: text.trim(),
      sender: "admin" as const,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    return HttpResponse.json([adminMessage], { status: 201 });
  }

  // Создаёт сообщение пользователя.
  // Creates user message.
  const userMessage = {
    id: mockChatMessages.length + 1,
    text: text.trim(),
    sender: "user" as const,
    timestamp: new Date().toISOString(),
    isRead: false,
  };
  // Создаёт ответ администратора.
  // Creates administrator response.
  const adminMessage = {
    id: mockChatMessages.length + 2,
    text: getRandomAdminResponse(),
    sender: "admin" as const,
    timestamp: new Date().toISOString(),
    isRead: false,
  };
  // Возвращает оба сообщения.
  // Returns both messages.
  return HttpResponse.json([userMessage, adminMessage], { status: 201 });
});

// Экспортирует все обработчики единым массивом.
// Exports all handlers as a single array.
export const handlers = [
  healthHandler,
  getMockDataHandler,
  createMockDataHandler,
  loginHandler,
  registerHandler,
  getChatMessagesHandler,
  getChatStatusHandler,
  sendChatMessageHandler,
];
