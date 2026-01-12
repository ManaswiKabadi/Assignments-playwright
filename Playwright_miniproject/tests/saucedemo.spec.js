import{test , expect} from'@playwright/test';

// Common setup
test.beforeEach(async({page})=>{
await page.goto('https://www.saucedemo.com/');
});

//Helper function to perform login
async function login(page) {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('.inventory_container')).toBeVisible();
}

//Helper function to add first product to cart
async function addFirstProductToCart(page) {
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
}

//Helper function to proceed to cart
async function goToCart(page) {
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.cart_list')).toBeVisible();
}
//TESTS
///1. Login test
test('Login to the application', async ({ page }) => {
  await login(page);
});

// 2.Validate products are displayed
test('Validate products are displayed after login', async ({ page }) => {
  await login(page);
  await expect(page.locator('.inventory_item').first()).toBeVisible();
});

// 3.Add product to cart
test('Add product to cart', async ({ page }) => {
  await login(page);
  await addFirstProductToCart(page);

  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');
});

// 4.Open cart page
test('Open cart page', async ({ page }) => {
  await login(page);
  await addFirstProductToCart(page);
  await goToCart(page);
});

// 5.Validate checkout process
test('Validate checkout process', async ({ page }) => {
  await login(page);
  await addFirstProductToCart(page);
  await goToCart(page);

  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.locator('.checkout_summary_container')).toBeVisible();
});

// 6.Complete the purchase
test('Complete the purchase', async ({ page }) => {
  await login(page);
  await addFirstProductToCart(page);
  await goToCart(page);

  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});

// 7.Logout test
test('Logout from the application', async ({ page }) => {
  await login(page);
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

// 8.Invalid login test (no helper used intentionally)
test('Error message for invalid login', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('invalid_user');
  await page.getByPlaceholder('Password').fill('wrong_password');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service'
    );
});

// 9.Remove product from cart
test('Remove product from cart', async ({ page }) => {
  await login(page);
  await addFirstProductToCart(page);
  await goToCart(page);

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

// 10.Sort products by price
test('Products can be sorted by price (low to high)', async ({ page }) => {
  await login(page);
  await page.selectOption('.product_sort_container', 'lohi');
  await expect(page.locator('.inventory_item').first()).toBeVisible();
});

// 11.Add multiple products to cart
test('Add multiple products to cart', async ({ page }) => {
  await login(page);
  await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

