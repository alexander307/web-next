"use client";

// Клиентский контекст mock-сессии.
// Client context for the mock session.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { UserResponse } from "../types/api";
import { getAllMockAccounts } from "../mocks/account-store";

export const MOCK_SESSION_KEY = "mock-auth-user";
export const MOCK_TARIFF_KEY_PREFIX = "mock-auth-tariff";

interface MockAuthContextValue {
  user: UserResponse | null;
  login: (user: UserResponse) => void;
  logout: () => void;
  ready: boolean;
  // Выбранный на странице тарифа ID (незавершённый выбор).
  selectedPlanId: string | null;
  setSelectedPlanId: (id: string | null) => void;
  // Завершённый тариф (подтверждён после mock-оплаты).
  completedPlanId: string | null;
  setCompletedPlanId: (id: string | null) => void;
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

// Ключ localStorage для хранения завершённого тарифа пользователя.
// localStorage key for storing a user's completed tariff.
function getTariffKey(userId: number): string {
  return `${MOCK_TARIFF_KEY_PREFIX}-${userId}`;
}

// Чтение тарифа из localStorage.
// Read tariff from localStorage.
function readTariff(userId: number): { selected: string | null; completed: string | null } {
  if (typeof window === "undefined") return { selected: null, completed: null };
  const key = getTariffKey(userId);
  const raw = window.localStorage.getItem(key);
  if (!raw) return { selected: null, completed: null };
  try {
    const parsed = JSON.parse(raw);
    return { selected: parsed.selected ?? null, completed: parsed.completed ?? null };
  } catch {
    return { selected: null, completed: null };
  }
}

// Провайдер mock-сессии восстанавливает и сохраняет пользователя.
// The mock session provider restores and persists the current user.
export function MockAuthProvider({ children }: { children: ReactNode }) {
  // Всегда null при инициализации — предотвращает SSR mismatch.
  // Always null on init — prevents SSR hydration mismatch.
  const [user, setUser] = useState<UserResponse | null>(null);

  // Восстанавливает сессию из localStorage после гидратации.
  // Restores session from localStorage after hydration.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MOCK_SESSION_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const restoredUser = findMockUser(parsed);
        if (restoredUser) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUser(restoredUser);
        }
      }
    } catch {
      window.localStorage.removeItem(MOCK_SESSION_KEY);
    }
    window.localStorage.removeItem(MOCK_SESSION_KEY);
    setReady(true);
  }, []);

  // Считываем тариф из localStorage и инициализируем state.
  // Read tariff from localStorage and initialize state.
  const initialTariff = user ? readTariff(user.id) : { selected: null, completed: null };
  const [selectedPlanId, setSelectedPlanIdState] = useState<string | null>(initialTariff.selected);
  const [completedPlanId, setCompletedPlanIdState] = useState<string | null>(initialTariff.completed);

  // Обновляем state при смене пользователя.
  // Update state when user changes.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!user) {
      setSelectedPlanIdState(null);
      setCompletedPlanIdState(null);
    } else {
      const data = readTariff(user.id);
      setSelectedPlanIdState(data.selected);
      setCompletedPlanIdState(data.completed);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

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
    // Очищаем тарифные данные текущего пользователя.
    // Clear tariff data for the current user.
    if (user) {
      window.localStorage.removeItem(getTariffKey(user.id));
    }
    setUser(null);
  }, [user]);

  // Устанавливает выбранный тариф (незавершённый выбор на странице pricing).
  // Sets the selected plan (uncompleted selection on pricing page).
  const setSelectedPlanId = useCallback((id: string | null) => {
    if (!user) return;
    // Обновляем state немедленно.
    // Update state immediately.
    setSelectedPlanIdState(id);
    if (id) {
      window.localStorage.setItem(getTariffKey(user.id), JSON.stringify({ selected: id, completed: null }));
    } else {
      window.localStorage.removeItem(getTariffKey(user.id));
    }
  }, [user]);

  // Устанавливает завершённый тариф (подтверждён после mock-оплаты).
  // Sets the completed plan (confirmed after mock payment).
  const setCompletedPlanId = useCallback((id: string | null) => {
    if (!user) return;
    const key = getTariffKey(user.id);
    const raw = window.localStorage.getItem(key);
    let selected: string | null = null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        selected = parsed.selected ?? null;
      } catch {
        // ignore
      }
    }
    // Обновляем state немедленно.
    // Update state immediately.
    setCompletedPlanIdState(id);
    if (id) {
      window.localStorage.setItem(key, JSON.stringify({ selected: id, completed: id }));
    } else {
      window.localStorage.setItem(key, JSON.stringify({ selected, completed: null }));
    }
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      ready,
      selectedPlanId,
      setSelectedPlanId,
      completedPlanId,
      setCompletedPlanId,
    }),
    [user, login, logout, ready, selectedPlanId, setSelectedPlanId, completedPlanId, setCompletedPlanId]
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
