export class ShopPage {
  constructor(page) {
    this.page = page;
    this.shopHeading = page.getByRole('heading', { name: 'Shop Name' });
  }
}
