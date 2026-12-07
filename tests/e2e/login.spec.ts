import { test, expect } from "@playwright/test";

test("mock login supports valid credentials and session reload", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("link", { name: "Регистрация" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Вход" })).toBeVisible();
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.getByLabel("Логин / Email / Телефон").fill("ivan_petrov");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();

  await expect(page).toHaveURL("/dashboard");
  await expect(page.getByRole("link", { name: "Иван Сергеевич Петров" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Регистрация" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Вход" })).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "здесь будет личный кабинет пользователя" })
  ).toBeVisible();
  await expect(page.getByText("ivan_petrov")).toBeVisible();
  await expect(page.getByRole("link", { name: "Иван Сергеевич Петров" })).toBeVisible();

  await page.reload();
  await expect(page.getByText("ivan_petrov")).toBeVisible();
});

test("registration creates a persistent account and starts a session", async ({ page }) => {
  await page.goto("/register");
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.getByLabel("Логин").fill("registered_user");
  await page.getByLabel("Email").fill("registered@example.com");
  await page.getByLabel("Имя").fill("Registered");
  await page.getByLabel("Фамилия").fill("User");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(page).toHaveURL("/dashboard");
  await expect(
    page.getByRole("heading", { name: "здесь будет личный кабинет пользователя" })
  ).toBeVisible();
  await expect(page.getByText("registered_user")).toBeVisible();
  await expect(page.getByText("registered@example.com")).toBeVisible();
  await expect(page.getByRole("link", { name: "Registered User" })).toBeVisible();

  await page.reload();
  await expect(page.getByText("registered_user")).toBeVisible();

  await page.evaluate(() => localStorage.removeItem("mock-auth-user"));
  await page.goto("/login");
  await page.getByLabel("Логин / Email / Телефон").fill("registered@example.com");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL("/dashboard");
  await expect(page.getByText("registered_user")).toBeVisible();
});

test("authenticated header falls back to login when the name is unavailable", async ({ page }) => {
  await page.goto("/login");
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem(
      "mock-accounts-v1",
      JSON.stringify([
        {
          user: {
            id: 4,
            login: "nameless_user",
            email: "nameless@example.com",
            first_name: "",
            last_name: "",
            is_active: true,
            created_at: "2025-01-01T00:00:00.000Z",
            updated_at: "2025-01-01T00:00:00.000Z",
          },
          password: "password123",
        },
      ])
    );
  });
  await page.reload();
  await page.getByLabel("Логин / Email / Телефон").fill("nameless_user");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();

  await expect(page).toHaveURL("/dashboard");
  const profileLink = page.getByRole("link", { name: "nameless_user" });
  await expect(profileLink).toBeVisible();
  await expect(profileLink).toHaveAttribute("href", "/dashboard");
  await expect(profileLink.locator("svg")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("button", { name: "nameless_user" })).toHaveCount(0);
});

test("mock login rejects invalid credentials", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Логин / Email / Телефон").fill("unknown");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();

  await expect(page.getByText("Неверный логин или пароль")).toBeVisible();
  await expect(page).toHaveURL("/login");
});

test("logout and protected dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByLabel("Логин / Email / Телефон").fill("maria_sidorova");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL("/dashboard");

  await page.goto("/dashboard");
  await expect(page.getByText("maria_sidorova")).toBeVisible();
  await expect(page.getByRole("link", { name: "Мария Александровна Сидорова" })).toBeVisible();
  await page.getByRole("button", { name: "Выйти" }).click();
  await expect(page).toHaveURL("/login");
  await expect(page.getByRole("link", { name: "Регистрация" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Вход" })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("mock-auth-user"))).toBeNull();

  await page.goto("/dashboard");
  await expect(page).toHaveURL("/login");
});
