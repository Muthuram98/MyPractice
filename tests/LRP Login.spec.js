import { test, expect } from "@playwright/test";

test("Login to the LRP Application", async ({ page }) => {
  await page.goto("https://lrpv2.solverminds.net/main");

  await expect(page).toHaveURL("https://lrpv2.solverminds.net/main");

  await expect(page).toHaveTitle("SVM LRPV2 ");

  const UsernameField = page.locator("#nfr_login_authname");

  expect(UsernameField).toBeVisible;

  await page.fill("#nfr_login_authname", "Superuser");
  await page.fill("#nfr_login_authid", "P@ssw0rd");

  await page.locator("#nfr_login_btnlogin").click();

  await page.waitForTimeout(5000);
});
