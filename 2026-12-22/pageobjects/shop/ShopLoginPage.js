import { expect } from '@playwright/test';

export class ShopLoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder('email@example.com', { exact: true });
    this.passwordInput = page.getByPlaceholder('enter your passsword', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  }

  async login(username, password) {
    await this.emailInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL(/#\/dashboard\/dash$/);
  }
}
