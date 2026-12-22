import { expect, test } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage.js';

test('opens contact instructions in a child window', async ({ page }) => {
  test.setTimeout(60_000);

  const loginPage = new LoginPage(page);
  await loginPage.goto();

  const resumeMaterialPage = await loginPage.openResumeMaterialPage();

  await expect(resumeMaterialPage.contactText).toBeVisible();
});
