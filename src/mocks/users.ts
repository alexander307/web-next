// Мок-данные пользователей для тестирования.
// Mock user data for testing.
import type { UserResponse } from "../types/api";

// Тестовые пользователи — данные для разработки и демонстрации.
// Test users — data for development and demo.
export const mockUsers: UserResponse[] = [
  {
    // Пользователь 1 — вход по логину.
    // User 1 — login by username.
    id: 1,
    login: "ivan_petrov",
    email: "ivan@example.com",
    phone: "+7 (999) 111-11-11",
    last_name: "Петров",
    first_name: "Иван",
    middle_name: "Сергеевич",
    birth_date: "1990-05-15",
    avatar_url: null,
    address: "Москва, ул. Ленина, д. 1",
    is_active: true,
    role: "user",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-06-20T14:30:00Z",
    last_login_at: "2024-12-01T09:00:00Z",
  },
  {
    // Пользователь 2 — вход по email.
    // User 2 — login by email.
    id: 2,
    login: "maria_sidorova",
    email: "maria@example.com",
    phone: "+7 (999) 222-22-22",
    last_name: "Сидорова",
    first_name: "Мария",
    middle_name: "Александровна",
    birth_date: "1992-08-22",
    avatar_url: null,
    address: "Санкт-Петербург, Невский пр., д. 10",
    is_active: true,
    role: "user",
    created_at: "2024-02-10T12:00:00Z",
    updated_at: "2024-07-15T16:45:00Z",
    last_login_at: "2024-11-28T18:20:00Z",
  },
  {
    // Пользователь 3 — вход по телефону, роль admin.
    // User 3 — login by phone, admin role.
    id: 3,
    login: "alexey_ivanov",
    email: "alexey@example.com",
    phone: "+7 (999) 333-33-33",
    last_name: "Иванов",
    first_name: "Алексей",
    middle_name: null,
    birth_date: "1988-12-03",
    avatar_url: null,
    address: "Казань, ул. Баумана, д. 5",
    is_active: true,
    role: "admin",
    created_at: "2024-03-05T08:30:00Z",
    updated_at: "2024-08-10T11:15:00Z",
    last_login_at: "2024-12-04T20:00:00Z",
  },
];

// Тестовые пароли для пользователей (только для разработки).
// Test passwords for users (development only).
export const mockPasswords: Record<number, string> = {
  1: "password123",
  2: "password123",
  3: "password123",
};

// Моковые тарифы для встроенных пользователей.
// Mock tariffs for built-in users.
export const mockTariffs: Record<number, string> = {
  1: "Бесплатный",
  2: "Стандарт",
  3: "Премиум",
};
