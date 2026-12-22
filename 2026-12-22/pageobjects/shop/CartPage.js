export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartButton = page.locator('button[routerlink="/dashboard/cart"]');
  }

  async open() {
    await this.cartButton.click();
  }

  product(productName) {
    return this.page.getByText(productName, { exact: true });
  }
}
