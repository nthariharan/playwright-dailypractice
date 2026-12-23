import { expect } from '@playwright/test';

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.cvvInput = page.locator('.field').filter({ hasText: 'CVV Code ?' }).getByRole('textbox');
    this.cardholderInput = page.locator('.field').filter({ hasText: 'Name on Card' }).getByRole('textbox');
    this.countryInput = page.getByPlaceholder('Select Country');
    this.placeOrderAction = page.getByText('Place Order', { exact: true });
  }

  async completePayment(cvv, cardholderName) {
    await this.cvvInput.fill(cvv);
    await this.cardholderInput.fill(cardholderName);
  }

  async selectCountry(countryName) {
    await this.countryInput.pressSequentially(countryName);
    await this.page.getByText(countryName, { exact: true }).click();
  }

  async placeOrder() {
    await this.placeOrderAction.click();
  }

  async completeOrder({ cvv, cardholderName, countryName }) {
    await this.completePayment(cvv, cardholderName);
    await this.selectCountry(countryName);
    await expect(this.countryInput).toHaveValue(countryName);
    await this.placeOrder();
  }
}
