// @ts-check
import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

// Credentials
const username = "testplaywrightautomation@gmail.com";
const password = "Test@123";
const url = "https://demoblaze.com/";


test("Verify Welcome Message is Visible", async ({ page }) => {
  await page.goto(url);
  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
  await expect(page.locator("//a[contains(text(), 'Welcome testplaywrightautomation@gmail.com')]")).toBeVisible();
});


