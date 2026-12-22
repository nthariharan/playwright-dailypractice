export class HomePage {
  constructor(page) {
    this.page = page;
    this.homeButton = page.getByRole('button', { name: /HOME/ });
  }

  async open() {
    await this.homeButton.click();
  }

  async addProductToCart(productName) {
    const productCard = this.page.locator('.card').filter({
      has: this.page.getByRole('heading', { name: productName, exact: true }),
    });
    await productCard.getByRole('button', { name: /Add To Cart/i }).click();
  }
}
