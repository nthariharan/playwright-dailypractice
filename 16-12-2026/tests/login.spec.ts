import { test, expect } from '@playwright/test';

test('logs in with credentials from .env', async ({ page }) => {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD in .env before running this test.');
  }

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/\/angularpractice\/shop\/?$/);
});
