"use client";

// Клиентский контекст mock-сессии.
// Client context for the mock session.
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
import type { UserResponse } from "../types/api";
import { getAllMockAccounts } from "../mocks/account-store";

export const MOCK_SESSION_KEY = "mock-auth-user";

interface MockAuthContextValue {
  user: UserResponse | null;
  login: (user: UserResponse) => void;
  logout: () => void;
  ready: boolean;
}

const MockAuthContext = createContext<MockAuthContextValue | null>(null);

// Возвращает канонические данные пользователя из mock-каталога.
// Returns canonical user data from the mock account catalog.
function findMockUser(value: unknown): UserResponse | null {
  if (!value || typeof value !== "object") return null;
  const id = (value as { id?: unknown }).id;
  if (typeof id !== "number" || typeof window === "undefined") return null;
  return (
    getAllMockAccounts(window.localStorage).find((account) => account.user.id === id)
      ?.user ?? null
  );
}

// Провайдер mock-сессии восстанавливает и сохраняет пользователя.
// The mock session provider restores and persists the current user.
export function MockAuthProvider({ children }: { children: ReactNode }) {
  // Всегда null при инициализации — предотвращает SSR mismatch.
  // Always null on init — prevents SSR hydration mismatch.
  const [user, setUser] = useState<UserResponse | null>(null);

  // Восстанавливает сессию из localStorage после гидратации.
  // Restores session from localStorage after hydration.
  const restoredRef = useRef(false);
  useEffect(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    try {
      const saved = window.localStorage.getItem(MOCK_SESSION_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const restoredUser = findMockUser(parsed);
        if (restoredUser) {
          setUser(restoredUser);
          return;
        }
      }
    } catch {
      window.localStorage.removeItem(MOCK_SESSION_KEY);
    }
    window.localStorage.removeItem(MOCK_SESSION_KEY);
  }, []);

  const ready = restoredRef.current;

  // Сохраняет выбранного мокового пользователя в localStorage и обновляет сессию.
  // Persists the selected mock user and updates the session.
  const login = useCallback((nextUser: UserResponse) => {
    const currentUser = findMockUser(nextUser);
    if (!currentUser || !currentUser.is_active) return;
    window.localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(currentUser));
    setUser(currentUser);
  }, []);

  // Очищает сохранённую mock-сессии и сбрасывает состояние пользователя.
  // Clears the saved mock session and resets the current user.
  const logout = useCallback(() => {
    window.localStorage.removeItem(MOCK_SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, login, logout, ready }),
    [user, login, logout, ready]
  );

  return (
    <MockAuthContext.Provider value={value}>
      {children}
    </MockAuthContext.Provider>
  );
}

// Возвращает mock-сессию и проверяет наличие провайдера контекста.
// Returns the mock session and verifies that a provider is available.
export function useMockAuth() {
  const context = useContext(MockAuthContext);
  if (!context) {
    throw new Error("useMockAuth must be used within MockAuthProvider");
  }
  return context;
}
