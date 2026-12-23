import { expect } from '@playwright/test';

export class SignOutPage {
  constructor(page) {
    this.signOutButton = page.getByRole('button', { name: 'Sign Out', exact: true });
  }

  async verifySignedIn() {
    await expect(this.signOutButton).toBeVisible();
  }

  async signOut() {
    await this.signOutButton.click();
  }
}
