import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/testData';

test('Complete E2E Flow', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  //  Login
  await login.goto();
  await login.login(users.validUser.username, users.validUser.password);
  await expect(await products.isLoaded()).toContain('Products');

  // Product search / listing
  await products.addProductToCart();

  // Add to cart
  await products.goToCart();

  // Checkout flow
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '12345');
  await checkout.finishOrder();

  // Order confirmation
  await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
});
