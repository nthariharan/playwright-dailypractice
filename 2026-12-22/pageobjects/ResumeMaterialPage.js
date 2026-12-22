export class ResumeMaterialPage {
  constructor(page) {
    this.page = page;
    this.contactText = page.getByText(/please email us at/i);
  }
}
