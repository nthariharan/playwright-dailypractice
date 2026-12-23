import { expect } from '@playwright/test';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartButton = page
      .getByRole('button', { name: /cart/i })
      .filter({ has: page.getByText('Cart', { exact: true }) });
    this.checkoutButton = page.getByRole('button', { name: /checkout/i });
  }

  async open() {
    await this.cartButton.click();
  }

  async proceedToCheckout(productName) {
    await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    await this.checkoutButton.click();
  }
}
