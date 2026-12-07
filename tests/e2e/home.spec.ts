import { test, expect } from "@playwright/test";

test("главная страница загружается и содержит заголовок", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Next\.js App/);
  await expect(page.locator("h1")).toContainText("Резюме");
});

test("главная страница разделяет проекты базы данных, аналогичные проекты и backend", async ({
  page,
}) => {
  await page.goto("/");

  const sectionHeadingLocator = page.getByRole("heading", {
    name: /^(Базы данных|Аналогичные проекты|Backend)$/,
  });
  await expect(sectionHeadingLocator).toHaveCount(3);
  const sectionHeadings = await sectionHeadingLocator.allTextContents();
  expect(sectionHeadings).toEqual(["Базы данных", "Аналогичные проекты", "Backend"]);

  const databaseCard = page
    .getByRole("heading", { name: "Базы данных" })
    .locator("xpath=../..");
  const databaseLink = databaseCard.getByRole("link", { name: "База данных" });
  await expect(databaseLink).toHaveAttribute("href", "https://github.com/alexander307/db");
  await expect(databaseLink).toHaveAttribute("target", "_blank");
  await expect(databaseLink).toHaveAttribute("rel", "noopener noreferrer");

  const similarProjectsCard = page
    .getByRole("heading", { name: "Аналогичные проекты" })
    .locator("xpath=../..");
  const similarProjectLinks = similarProjectsCard.getByRole("link");
  await expect(similarProjectLinks).toHaveCount(3);
  await expect(similarProjectLinks.nth(0)).toHaveText("Проект на Angular (скоро)");
  await expect(similarProjectLinks.nth(1)).toHaveText("Проект на Vue (скоро)");
  await expect(similarProjectLinks.nth(2)).toHaveText("Проект на Svelte (скоро)");

  const backendCard = page
    .getByRole("heading", { name: "Backend" })
    .locator("xpath=../..");
  for (const project of ["PHP Laravel", "PHP Symphony", "NodeJS", "Python", "Java"]) {
    await expect(backendCard.getByText(project, { exact: true })).toBeVisible();
  }
  await expect(backendCard.getByText("Скоро", { exact: true })).toHaveCount(5);
  await expect(backendCard.getByRole("link")).toHaveCount(0);
});

test("страница 404 возвращает статус 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist-xyz");
  expect(response?.status()).toBe(404);
});
