import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { CartPage } from '../../pageobjects/shop/CartPage.js';
import { HomePage } from '../../pageobjects/shop/HomePage.js';
import { ShopLoginPage } from '../../pageobjects/shop/ShopLoginPage.js';
import { SignOutPage } from '../../pageobjects/shop/SignOutPage.js';

const { products } = JSON.parse(
  readFileSync(new URL('../../testdata/products.json', import.meta.url), 'utf8'),
);

test('adds one selected product to the cart', async ({ page }) => {
  const { SHOP_USERNAME, SHOP_PASSWORD } = process.env;
  if (!SHOP_USERNAME || !SHOP_PASSWORD)
    throw new Error('Set SHOP_USERNAME and SHOP_PASSWORD in the local .env file.');

  const productName = process.env.SHOP_PRODUCT || products[0];
  if (!products.includes(productName))
    throw new Error(`Unknown SHOP_PRODUCT "${productName}". Choose from: ${products.join(', ')}.`);

  const loginPage = new ShopLoginPage(page);
  const homePage = new HomePage(page);
  const cartPage = new CartPage(page);
  const signOutPage = new SignOutPage(page);
  await loginPage.goto();
  await loginPage.login(SHOP_USERNAME, SHOP_PASSWORD);

  await expect(page).toHaveURL(/#\/dashboard\/dash$/);
  await expect(signOutPage.signOutButton).toBeVisible();

  await homePage.addProductToCart(productName);
  await cartPage.open();
  await expect(cartPage.product(productName)).toBeVisible();
});
