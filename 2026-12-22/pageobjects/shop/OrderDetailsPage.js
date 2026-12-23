import { expect } from '@playwright/test';

export class OrderDetailsPage {
  constructor(page) {
    this.page = page;
    this.billingAddressHeading = page.getByText(/billing address/i);
    this.deliveryAddressHeading = page.getByText(/delivery address/i);
  }

  async verifyOrderDetails({ orderId, productName, price, email, country }) {
    const exactText = (value) => this.page.getByText(value, { exact: true });

    await expect(exactText(productName)).toBeVisible();
    await expect(exactText(price)).toBeVisible();
    await expect(exactText(orderId)).toBeVisible();
    await expect(this.billingAddressHeading).toBeVisible();
    await expect(this.deliveryAddressHeading).toBeVisible();
    await expect(exactText(email)).toHaveCount(2);
    await expect(exactText(`Country - ${country}`)).toHaveCount(2);
  }
}
