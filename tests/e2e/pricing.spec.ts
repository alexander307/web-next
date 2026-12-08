import { expect, test, type Page } from "@playwright/test";

async function authenticateAsDefaultUser(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Логин / Email / Телефон").fill("ivan_petrov");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL("/dashboard");
}

test("pricing page publicly displays three demo plans", async ({ page }) => {
  await page.goto("/pricing");

  await expect(page.getByRole("heading", { name: "Тарифы", level: 1 })).toBeVisible();
  await expect(page.getByText("Демонстрационные данные")).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Выбрать" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Войти для оплаты" })).toHaveCount(1);
  await expect(page.getByRole("article").getByRole("link")).toHaveCount(0);

  for (const plan of ["Стартовый", "Стандартный", "Премиум"]) {
    await expect(page.getByRole("heading", { name: plan, level: 2 })).toBeVisible();
  }
  await expect(page.getByText("Цена уточняется")).toHaveCount(3);
  await expect(page.getByRole("listitem")).toHaveCount(6);
});

test("pricing cards adapt to desktop and mobile without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/pricing");

  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(3);
  const desktopBoxes = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width } = element.getBoundingClientRect();
      return { x, y, width };
    })
  );
  expect(desktopBoxes).toHaveLength(3);
  expect(Math.abs(desktopBoxes[0].y - desktopBoxes[1].y)).toBeLessThan(1);
  expect(Math.abs(desktopBoxes[1].y - desktopBoxes[2].y)).toBeLessThan(1);
  expect(desktopBoxes[0].x).toBeLessThan(desktopBoxes[1].x);
  expect(desktopBoxes[1].x).toBeLessThan(desktopBoxes[2].x);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true
  );

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileBoxes = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y } = element.getBoundingClientRect();
      return { x, y };
    })
  );
  expect(mobileBoxes[0].x).toBeCloseTo(mobileBoxes[1].x, 0);
  expect(mobileBoxes[1].x).toBeCloseTo(mobileBoxes[2].x, 0);
  expect(mobileBoxes[0].y).toBeLessThan(mobileBoxes[1].y);
  expect(mobileBoxes[1].y).toBeLessThan(mobileBoxes[2].y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true
  );
});

test("only authenticated users can select a plan", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByRole("button", { name: "Выбрать" })).toHaveCount(0);

  await authenticateAsDefaultUser(page);
  await page.goto("/pricing");
  await expect(page.getByRole("button", { name: "Выбрать" })).toHaveCount(3);

  const starterCard = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Стартовый", level: 2 }) });
  await starterCard.getByRole("button", { name: "Выбрать" }).click();
  await expect(starterCard.getByRole("button", { name: "Выбрано" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(starterCard).toHaveCSS("border-top-width", "2px");
});

test("payment actions route guests to login and appear for the selected authenticated plan", async ({
  page,
}) => {
  await page.goto("/pricing");
  const guestPaymentLink = page.getByRole("link", { name: "Войти для оплаты" });
  await expect(guestPaymentLink).toHaveAttribute("href", "/login");
  await expect(page.getByRole("article").getByRole("link")).toHaveCount(0);
  await guestPaymentLink.click();
  await expect(page).toHaveURL("/login");

  await authenticateAsDefaultUser(page);
  await page.goto("/pricing");
  await expect(page.getByRole("link", { name: "Оплатить" })).toHaveCount(0);

  const standardCard = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Стандартный", level: 2 }) });
  await standardCard.getByRole("button", { name: "Выбрать" }).click();

  const authenticatedPaymentLink = page.getByRole("link", { name: "Оплатить" });
  await expect(authenticatedPaymentLink).toHaveAttribute("href", "/payment");
  await expect(page.getByRole("article").getByRole("link")).toHaveCount(0);
});

test("header links to pricing for guests and shows an accessible profile link when signed in", async ({
  page,
}) => {
  await page.goto("/");
  const pricingLink = page.getByRole("link", { name: "Тарифы" });
  await expect(pricingLink).toHaveAttribute("href", "/pricing");
  await expect(page.getByRole("link", { name: "Регистрация" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Вход" })).toBeVisible();
  await pricingLink.click();
  await expect(page).toHaveURL("/pricing");

  await authenticateAsDefaultUser(page);
  const profileLink = page.getByRole("link", { name: "Иван Сергеевич Петров" });
  await expect(page.getByRole("link", { name: "Тарифы" })).toHaveAttribute("href", "/pricing");
  await expect(profileLink).toHaveAttribute("href", "/dashboard");
  await expect(profileLink.locator("svg")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("button", { name: "Иван Сергеевич Петров" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Выйти" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Регистрация" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Вход" })).toHaveCount(0);

  await profileLink.click();
  await expect(page).toHaveURL("/dashboard");
  await expect(page.getByText("ivan_petrov")).toBeVisible();
});

test("selecting a different plan replaces the previous selection", async ({ page }) => {
  await authenticateAsDefaultUser(page);
  await page.goto("/pricing");

  const starterCard = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Стартовый", level: 2 }) });
  const premiumCard = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Премиум", level: 2 }) });

  await starterCard.getByRole("button", { name: "Выбрать" }).click();
  await premiumCard.getByRole("button", { name: "Выбрать" }).click();

  await expect(page.getByRole("button", { name: "Выбрано" })).toHaveCount(1);
  await expect(starterCard.getByRole("button", { name: "Выбрать" })).toHaveAttribute(
    "aria-pressed",
    "false"
  );
  await expect(premiumCard.getByRole("button", { name: "Выбрано" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(starterCard).toHaveCSS("border-top-width", "1px");
  await expect(premiumCard).toHaveCSS("border-top-width", "2px");
});
