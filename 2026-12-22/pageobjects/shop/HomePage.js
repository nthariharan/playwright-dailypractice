import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.homeButton = page.getByRole('button', { name: /home$/i });
    this.productCards = page.locator('.card');
  }

  async open() {
    await this.homeButton.click();
  }

  async addProductToCartAndGetPrice(productName) {
    const productCard = this.productCard(productName);
    const price = productCard.getByText(/^\$\s*[\d,]+$/);
    await expect(price).toBeVisible();
    const priceText = (await price.innerText()).replace(/\s+/g, ' ').trim();
    const addToCartButton = productCard.getByRole('button', { name: /add to cart$/i });
    await addToCartButton.click();
    return priceText;
  }

  productCard(productName) {
    const productHeading = this.page.getByRole('heading', { name: productName, exact: true });
    return this.productCards.filter({
      has: productHeading,
    });
  }
}
