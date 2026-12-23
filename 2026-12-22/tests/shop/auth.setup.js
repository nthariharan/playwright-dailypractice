import { test as setup } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ShopLoginPage } from '../../pageobjects/shop/ShopLoginPage.js';
import { SignOutPage } from '../../pageobjects/shop/SignOutPage.js';

const authFile = fileURLToPath(new URL('../../playwright/.auth/shop.json', import.meta.url));

setup('authenticate shop user', async ({ page }) => {
  const { SHOP_USERNAME, SHOP_PASSWORD } = process.env;
  if (!SHOP_USERNAME || !SHOP_PASSWORD)
    throw new Error('Set SHOP_USERNAME and SHOP_PASSWORD in the local .env file.');

  const loginPage = new ShopLoginPage(page);
  const signOutPage = new SignOutPage(page);
  await loginPage.goto();
  await loginPage.login(SHOP_USERNAME, SHOP_PASSWORD);
  await loginPage.verifySuccessfulLogin();
  await signOutPage.verifySignedIn();

  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
