import { test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { PageObjectManager } from '../../pageobjects/shop/PageObjectManager.js';

const { products } = JSON.parse(
  readFileSync(new URL('../../testdata/products.json', import.meta.url), 'utf8'),
);

const { SHOP_USERNAME, SHOP_PASSWORD } = process.env;
if (!SHOP_USERNAME || !SHOP_PASSWORD)
  throw new Error('Set SHOP_USERNAME and SHOP_PASSWORD in the local .env file.');

for (const { productName, shippingCountry, cvv, cardholderName } of products) {
  test(`places an order for ${productName}`, async ({ page }) => {
    const po = new PageObjectManager(page);
    await po.loginPage.goto();
    await po.loginPage.login(SHOP_USERNAME, SHOP_PASSWORD);
    await po.loginPage.verifySuccessfulLogin();
    await po.signOutPage.verifySignedIn();

    const expectedPrice = await po.homePage.addProductToCartAndGetPrice(productName);
    await po.cartPage.open();
    await po.cartPage.proceedToCheckout(productName);
    await po.checkoutPage.completeOrder({
      cvv,
      cardholderName,
      countryName: shippingCountry,
    });
    const orderId = await po.orderConfirmationPage.verifyOrder(productName, expectedPrice);
    await po.ordersPage.verifyAndOpenOrder(orderId, productName, expectedPrice);
    await po.orderDetailsPage.verifyOrderDetails({
      orderId,
      productName,
      price: expectedPrice,
      email: SHOP_USERNAME,
      country: shippingCountry,
    });
  });
}
