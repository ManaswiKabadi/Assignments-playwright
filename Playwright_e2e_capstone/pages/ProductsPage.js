export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('.title');
    this.addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async isLoaded() {
    return this.productTitle.textContent();
  }

  async addProductToCart() {
    await this.addToCartButton.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}
