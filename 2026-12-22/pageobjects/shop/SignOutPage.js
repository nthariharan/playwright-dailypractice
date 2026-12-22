export class SignOutPage {
  constructor(page) {
    this.signOutButton = page.getByRole('button', { name: 'Sign Out' });
  }

  async signOut() {
    await this.signOutButton.click();
  }
}
