import { expect, test } from "@playwright/test";

async function authenticateAsDefaultUser(page: import("@playwright/test").Page) {
  await page.goto("/login");
  await page.getByLabel("Логин / Email / Телефон").fill("ivan_petrov");
  await page.getByLabel("Пароль").fill("password123");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL("/dashboard");
}

test("guest access to payment redirects to login without showing the loader", async ({ page }) => {
  await page.goto("/payment");

  await expect(page).toHaveURL("/login");
  await expect(page.getByRole("progressbar")).toHaveCount(0);
});

test("authenticated demo payment shows a loader for 4 seconds then redirects to dashboard", async ({
  page,
}) => {
  await authenticateAsDefaultUser(page);
  await page.clock.install();
  await page.goto("/payment");

  await expect(
    page.getByRole("progressbar", { name: "Демонстрационная оплата" })
  ).toBeVisible();
  await page.clock.fastForward(3_999);
  await expect(page).not.toHaveURL("/dashboard");

  await page.clock.fastForward(1);
  await expect(page).toHaveURL("/dashboard");
});
