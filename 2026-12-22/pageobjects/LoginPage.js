import { ResumeMaterialPage } from './ResumeMaterialPage.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.resumeMaterialLink = page.locator('a.blinkingText').filter({ hasText: /resume.*material/i });
    this.usernameInput = page.getByLabel('Username:');
    this.passwordInput = page.getByLabel('Password:');
    this.userRole = page.getByRole('radio', { name: 'User' });
    this.termsCheckbox = page.getByLabel('I Agree to the terms and conditions');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.userConfirmationButton = page.getByRole('button', { name: 'Okay' });
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async loginAsUser(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.userRole.check();
    await this.userConfirmationButton.click();
    await this.termsCheckbox.check();
    await this.signInButton.click();
  }

  async openResumeMaterialPage() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.resumeMaterialLink.click(),
    ]);
    await popup.waitForURL(/documents-request/);
    return new ResumeMaterialPage(popup);
  }
}
