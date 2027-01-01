import { test, expect } from "@playwright/test";

test("Persian-first Playground supports core interactions", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/baab-ui/pr-8/");
  await expect(page.getByRole("heading", { name: "پلی‌گراند BAAB UI" })).toBeVisible();

  const nameInput = page.getByRole("textbox").first();
  await nameInput.fill("علی");
  await expect(nameInput).toHaveValue("علی");

  const checkbox = page.getByRole("checkbox").first();
  await checkbox.check({ force: true });
  await expect(checkbox).toBeChecked();

  await page.evaluate(() => window.scrollTo(0, 0));
  const faHeader = await page.locator("header").first().boundingBox();
  expect(faHeader?.y ?? 999).toBeLessThan(10);
  await page.screenshot({ path: "test-results/pr-8-persian.png", fullPage: true });

  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByText("Locale: en / Direction: ltr")).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  const enHeader = await page.locator("header").first().boundingBox();
  expect(enHeader?.y ?? 999).toBeLessThan(10);
  await page.screenshot({ path: "test-results/pr-8-english.png", fullPage: true });

  await page.getByRole("button", { name: "Details" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();

  expect(errors).toEqual([]);
});
