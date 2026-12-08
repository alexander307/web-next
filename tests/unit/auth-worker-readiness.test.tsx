import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import LoginPage from "../../src/app/login/page";
import RegisterPage from "../../src/app/register/page";

const { startMockWorker, loginMock, pushMock } = vi.hoisted(() => ({
  startMockWorker: vi.fn(),
  loginMock: vi.fn(),
  pushMock: vi.fn(),
}));

vi.mock("../../src/mocks/startBrowserMockWorker", () => ({
  startBrowserMockWorker: startMockWorker,
}));

vi.mock("../../src/auth/mock-auth-context", () => ({
  useMockAuth: () => ({ login: loginMock }),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("authentication form worker readiness", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: "login_taken" }),
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("waits for MSW before sending a login request", async () => {
    let resolveWorker!: () => void;
    startMockWorker.mockReturnValue(new Promise<void>((resolve) => (resolveWorker = resolve)));

    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText("Логин / Email / Телефон"), {
      target: { value: "ivan_petrov" },
    });
    fireEvent.change(screen.getByLabelText("Пароль"), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Войти" }));

    expect(startMockWorker).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();

    await act(async () => resolveWorker());
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledWith(
      "/auth/login",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("waits for MSW before sending a registration request", async () => {
    let resolveWorker!: () => void;
    startMockWorker.mockReturnValue(new Promise<void>((resolve) => (resolveWorker = resolve)));

    render(<RegisterPage />);
    fireEvent.change(screen.getByLabelText("Логин", { exact: false }), {
      target: { value: "registered_user" },
    });
    fireEvent.change(screen.getByLabelText("Email", { exact: false }), {
      target: { value: "registered@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Имя", { exact: false }), {
      target: { value: "Registered" },
    });
    fireEvent.change(screen.getByLabelText("Фамилия", { exact: false }), {
      target: { value: "User" },
    });
    fireEvent.change(screen.getByLabelText("Пароль", { exact: false }), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(startMockWorker).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();

    await act(async () => resolveWorker());
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledWith(
      "/auth/register",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("does not bypass MSW when worker startup fails", async () => {
    startMockWorker.mockRejectedValue(new Error("worker failed"));

    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText("Логин / Email / Телефон"), {
      target: { value: "ivan_petrov" },
    });
    fireEvent.change(screen.getByLabelText("Пароль"), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Не удалось связаться с сервером. Попробуйте позже."))
      .toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
