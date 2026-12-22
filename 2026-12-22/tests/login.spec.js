import { expect, test } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage.js';
import { ShopPage } from '../pageobjects/ShopPage.js';

test('logs in and opens the shop page', async ({ page }) => {
  const { LOGIN_USERNAME, LOGIN_PASSWORD } = process.env;
  if (!LOGIN_USERNAME || !LOGIN_PASSWORD)
    throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD in the local .env file.');

  const loginPage = new LoginPage(page);
  const shopPage = new ShopPage(page);

  await loginPage.goto();
  await loginPage.loginAsUser(LOGIN_USERNAME, LOGIN_PASSWORD);

  await expect(page).toHaveURL(/\/angularpractice\/shop/);
  await expect(shopPage.shopHeading).toBeVisible();
});
