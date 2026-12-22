export class OrdersPage {
  constructor(page) {
    this.ordersButton = page.getByRole('button', { name: /ORDERS/ });
  }

  async open() {
    await this.ordersButton.click();
  }
}
