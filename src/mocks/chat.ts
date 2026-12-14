// Мок-данные чата поддержки.
// Mock support chat data.
import type { ChatMessage, ChatAdminStatus } from "../types/api";

// Моковые сообщения чата — история диалога с администратором.
// Mock chat messages — conversation history with administrator.
export const mockChatMessages: ChatMessage[] = [
  {
    // Первое сообщение от пользователя.
    // First message from user.
    id: 1,
    text: "Здравствуйте! У меня вопрос по тарифам.",
    sender: "user",
    timestamp: "2024-12-10T10:00:00Z",
    isRead: true,
  },
  {
    // Ответ администратора.
    // Administrator response.
    id: 2,
    text: "Здравствуйте! Конечно, спрашивайте. Какой тариф вас интересует?",
    sender: "admin",
    timestamp: "2024-12-10T10:02:00Z",
    isRead: true,
  },
  {
    // Вопрос пользователя о премиум-тарифе.
    // User question about premium plan.
    id: 3,
    text: "В чём разница между тарифами Pro и Business?",
    sender: "user",
    timestamp: "2024-12-10T10:05:00Z",
    isRead: true,
  },
  {
    // Подробный ответ администратора.
    // Detailed administrator response.
    id: 4,
    text: "Тариф Pro включает базовые функции и поддержку по email. Business добавляет приоритетную поддержку, API-доступ и расширенную аналитику.",
    sender: "admin",
    timestamp: "2024-12-10T10:08:00Z",
    isRead: true,
  },
  {
    // Вопрос пользователя о скидках.
    // User question about discounts.
    id: 5,
    text: "А есть ли скидки для студентов?",
    sender: "user",
    timestamp: "2024-12-10T10:10:00Z",
    isRead: false,
  },
  {
    // Ответ администратора о скидках.
    // Administrator response about discounts.
    id: 6,
    text: "Да, для студентов действует скидка 30% на все тарифы. Нужно только подтвердить статус студента.",
    sender: "admin",
    timestamp: "2024-12-10T10:12:00Z",
    isRead: false,
  },
];

// Моковый статус администратора — всегда онлайн для демо.
// Mock administrator status — always online for demo.
export const mockAdminStatus: ChatAdminStatus = {
  isAdminOnline: true,
  lastSeen: "2024-12-10T10:12:00Z",
};

// Ответы администратора на сообщения пользователей.
// Administrator responses to user messages.
export const adminResponses: string[] = [
  "Спасибо за обращение! Сейчас проверю информацию.",
  "Хороший вопрос! Давайте разберёмся подробнее.",
  "Понял вас! Рекомендую обратить внимание на тариф Business — там есть всё что вам нужно.",
  "Отличный вопрос! Да, такая возможность доступна.",
  "Спасибо за ваш интерес! Могу предложить начать с бесплатного пробного периода.",
  "Здравствуйте! Рад помочь. Что именно вас интересует?",
  "Да, конечно! Давайте я расскажу подробнее.",
  "Понимаю вашу ситуацию. Вот что я могу предложить...",
  "Интересный вопрос! Ответ зависит от вашего варианта использования.",
  "Спасибо за обратную связь! Учту это при работе над улучшениями.",
];

// Возвращает случайный ответ администратора.
// Returns a random administrator response.
export function getRandomAdminResponse(): string {
  return adminResponses[Math.floor(Math.random() * adminResponses.length)];
}
