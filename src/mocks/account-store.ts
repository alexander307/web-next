import type { UserCreate, UserResponse } from "../types/api";
import { mockPasswords, mockTariffs, mockUsers } from "./users";

// Хранилище зарегистрированных mock-аккаунтов отделено от ключа текущей сессии.
// Registered mock accounts are stored separately from the current session key.
export const MOCK_ACCOUNTS_KEY = "mock-accounts-v1";

export interface MockAccount {
  user: UserResponse;
  password: string;
  tariff?: string;
}

type RegistrationResult =
  | { success: true; account: MockAccount }
  | { success: false; reason: "login_taken" | "email_taken" };

// Проверяет, является ли сохранённое значение объектом каталога.
// Checks whether a stored value is a catalog object.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// Проверяет обязательные поля и допустимые границы пароля аккаунта.
// Checks required fields and the account password length limits.
function isMockAccount(value: unknown): value is MockAccount {
  if (!isRecord(value) || !isRecord(value.user)) return false;
  const { user, password } = value;
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    password.length <= 255 &&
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

// Отбрасывает повреждённый каталог с пересекающимися идентификаторами.
// Rejects a damaged catalog containing duplicate or conflicting identifiers.
function parseAccounts(value: unknown): MockAccount[] | null {
  if (!Array.isArray(value) || !value.every(isMockAccount)) return null;

  const ids = new Set<number>();
  const logins = new Set<string>();
  const emails = new Set<string>();

  for (const account of value) {
    const login = account.user.login.trim().toLowerCase();
    const email = account.user.email.trim().toLowerCase();
    if (
      ids.has(account.user.id) ||
      logins.has(login) ||
      emails.has(email) ||
      mockUsers.some((user) => user.id === account.user.id) ||
      mockUsers.some(
        (user) =>
          user.login.trim().toLowerCase() === login ||
          user.email.trim().toLowerCase() === email
      )
    ) {
      return null;
    }

    ids.add(account.user.id);
    logins.add(login);
    emails.add(email);
  }

  return value;
}

// Восстанавливает аккаунты и очищает поврежденные или устаревшие данные.
// Restores accounts and removes damaged or invalid stored data.
export function loadRegisteredAccounts(storage: Storage): MockAccount[] {
  const serialized = storage.getItem(MOCK_ACCOUNTS_KEY);
  if (serialized === null) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch (error) {
    console.error("Discarding invalid mock account storage.", error);
    storage.removeItem(MOCK_ACCOUNTS_KEY);
    return [];
  }

  const accounts = parseAccounts(parsed);
  if (accounts === null) {
    console.error("Discarding invalid mock account storage: invalid account data.");
    storage.removeItem(MOCK_ACCOUNTS_KEY);
    return [];
  }

  return accounts;
}

export function saveRegisteredAccounts(storage: Storage, accounts: MockAccount[]) {
  storage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(accounts));
}

// Объединяет встроенные тестовые учётные записи и сохранённые регистрации.
// Combines built-in test accounts with persisted registrations.
export function getAllMockAccounts(storage: Storage): MockAccount[] {
  const builtInAccounts = mockUsers.map((user) => ({
    user,
    password: mockPasswords[user.id],
  }));
  return [...builtInAccounts, ...loadRegisteredAccounts(storage)];
}

// Создаёт аккаунт после проверки уникальности логина и email.
// Creates an account after checking login and email uniqueness.
export function createMockAccount(
  input: UserCreate,
  storage: Storage
): RegistrationResult {
  const accounts = loadRegisteredAccounts(storage);
  const login = input.login.trim();
  const email = input.email.trim();
  const normalizedLogin = login.toLowerCase();
  const normalizedEmail = email.toLowerCase();

  const allUsers = [...mockUsers, ...accounts.map((account) => account.user)];
  if (
    allUsers.some((user) => user.login.trim().toLowerCase() === normalizedLogin)
  ) {
    return { success: false, reason: "login_taken" };
  }
  if (
    allUsers.some((user) => user.email.trim().toLowerCase() === normalizedEmail)
  ) {
    return { success: false, reason: "email_taken" };
  }

  const timestamp = new Date().toISOString();
  const user: UserResponse = {
    id: Math.max(0, ...allUsers.map((item) => item.id)) + 1,
    login,
    email,
    phone: input.phone?.trim() || null,
    first_name: input.first_name.trim(),
    last_name: input.last_name.trim(),
    middle_name: input.middle_name?.trim() || null,
    birth_date: input.birth_date || null,
    avatar_url: input.avatar_url?.trim() || null,
    address: input.address?.trim() || null,
    is_active: input.is_active ?? true,
    created_at: timestamp,
    updated_at: timestamp,
    last_login_at: null,
  };
  const account = { user, password: input.password };

  saveRegisteredAccounts(storage, [...accounts, account]);
  return { success: true, account };
}

// Возвращает моковый тариф пользователя по ID.
// Returns the mock tariff for a user by ID.
export function getUserTariff(userId: number): string | undefined {
  return mockTariffs[userId];
}
