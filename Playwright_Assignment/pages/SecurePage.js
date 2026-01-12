export class SecurePage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('h2');
    this.logoutButton = page.locator('a[href="/logout"]');
    this.flashMessage = page.locator('#flash');
  }

  async isLoaded() {
    return this.header.textContent();
  }

  async logout() {
    await this.logoutButton.click();
  }

  async getFlashMessage() {
    return this.flashMessage.textContent();
  }
}
