import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('logs in with credentials from .env', async ({ page }) => {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD in .env before running this test.');
  }

  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/angularpractice\/shop\/?$/);
});
