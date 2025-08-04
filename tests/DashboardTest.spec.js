// @ts-check
import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    loginPage.nativeLogin();
});

test("Add a Product to Cart", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.addProductToCart();
    await expect(page.locator("(//tbody[@id='tbodyid']//tr)[1]")).toContainClass("success");
});
