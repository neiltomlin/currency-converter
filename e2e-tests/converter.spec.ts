import { test, expect } from "@playwright/test";

test("should be able to change the currency fields", async ({ page }) => {
  await page.goto("/converter");
  expect(page.getByText("Pound Sterling to US Dollar")).toBeVisible();
  await page.getByLabel("From:").selectOption("EUR");
  expect(page.getByText("Euro to US Dollar")).toBeVisible();
  await page.getByLabel("To:").selectOption("GBP");
  expect(page.getByText("Euro to Pound Sterling")).toBeVisible();
});

// The below tests would require mock set up and will be flakey depending on currency fluctuation
test("should converts initial values when submitting", async ({ page }) => {
  await page.goto("/converter");
  expect(page.getByText("Pound Sterling to US Dollar")).toBeVisible();
  expect(
    page.getByText("Submit your selections to view this conversion rate.")
  ).toBeVisible();
  await page.locator("[type=submit]").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("1.35USD")).toBeVisible();
  expect(
    page.getByText("Submit your selections to view this conversion rate.")
  ).not.toBeVisible();
});

test("should not require resubmitting when changing the value of same currencies already converted", async ({
  page,
}) => {
  await page.goto("/converter");
  await page.locator("[type=submit]").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("1.35USD")).toBeVisible();
  await page.getByRole("spinbutton").fill("50");
  await expect(page.getByText("67.36USD")).toBeVisible();
});

test("should be able to change currencies and amount and convert", async ({
  page,
}) => {
  await page.goto("/converter");
  await page.getByRole("spinbutton").fill("50");
  await page.getByLabel("From:").selectOption("EUR");
  await page.getByLabel("To:").selectOption("GBP");
  await page.locator("[type=submit]").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("43.64GBP")).toBeVisible();
});
