import { test, expect } from "@playwright/test";

test("should navigate to the converter page", async ({ page }) => {
  await page.goto("/");
  await page.click("text=View currency converter");
  await expect(page).toHaveURL("/converter");
  await expect(page.locator("h1")).toContainText("Currency Converter");
});
