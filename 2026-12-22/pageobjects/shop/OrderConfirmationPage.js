import { expect } from '@playwright/test';

export class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.successMessage = page.getByRole('heading', { name: /thankyou for the order/i });
    this.orderIdText = page.getByText(/\b[0-9a-f]{24}\b/i);
  }

  product(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  price(price) {
    return this.page.getByText(price, { exact: true });
  }

  async orderId() {
    const text = await this.orderIdText.innerText();
    const match = text.match(/[0-9a-f]{24}/i);
    if (!match)
      throw new Error('Could not read the order ID from the confirmation page.');
    return match[0];
  }

  async verifyOrder(productName, price) {
    await expect(this.successMessage).toBeVisible();
    await expect(this.product(productName)).toBeVisible();
    await expect(this.price(price)).toBeVisible();
    return this.orderId();
  }
}
