import { expect } from '@playwright/test';

export class OrdersPage {
  constructor(page) {
    this.page = page;
    this.ordersButton = page.getByRole('button', { name: /orders$/i });
    this.viewOrderButtons = page.getByRole('button', { name: /view/i });
  }

  async open() {
    await this.ordersButton.click();
    await this.viewOrderButtons.first().waitFor();
  }

  async viewOrder(orderId) {
    const orderRow = this.page.getByRole('row').filter({ hasText: orderId });
    await orderRow.getByRole('button', { name: 'View', exact: true }).click();
  }

  async verifyAndOpenOrder(orderId, productName, price) {
    await this.open();
    const orderRow = this.page.getByRole('row').filter({ hasText: orderId });
    await expect(orderRow).toContainText(orderId);
    await expect(orderRow).toContainText(productName);
    await expect(orderRow).toContainText(price);
    await this.viewOrder(orderId);
  }
}
