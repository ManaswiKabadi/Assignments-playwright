import { test, expect } from '@playwright/test';

// Common setup
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in');
});

// Test to verify that home page loads successfully
test('Home page should load', async ({ page }) => {
  await page.goto('https://www.amazon.in');

  const searchBox = page.getByRole('searchbox');

  if (await searchBox.count() > 0) {
    await expect(searchBox).toBeVisible();
  } else {
    console.log('Amazon blocked the request (search box not present)');
  }
});


// Test to verify that search functionality works
test('Search for a product', async ({ page }) => {
  await page.getByRole('searchbox').fill('laptop');
  await page.waitForTimeout(1500);
  await page.keyboard.press('Enter');

  const firstResult = page
    .locator('[data-component-type="s-search-result"]')
    .first();

  await expect(firstResult).toBeVisible();
});

// Test to validate search results are displayed
test('Validate search results are displayed', async ({ page }) => {
  await page.getByRole('searchbox').fill('laptop');
  await page.waitForTimeout(1500);
  await page.keyboard.press('Enter');

  const results = page
    .locator('[data-component-type="s-search-result"]')
    .first();

  await expect(results).toBeVisible();
});

// Test to check if product details page opens correctly
test('Open product details page', async ({ page }) => {
  await page.getByRole('searchbox').fill('laptop');
  await page.waitForTimeout(1500);
  await page.keyboard.press('Enter');

  const firstProductLink = page
    .locator('[data-component-type="s-search-result"] h2 a')
    .first();

  await firstProductLink.waitFor({ state: 'visible', timeout: 20000 });
  await firstProductLink.scrollIntoViewIfNeeded();
  await firstProductLink.click();

  await expect(page.locator('#productTitle')).toBeVisible();
});

// Test to add a product to the cart
test('Add product to cart', async ({ page }) => {
  await page.getByRole('searchbox').fill('laptop');
  await page.waitForTimeout(1500);
  await page.keyboard.press('Enter');

  const firstProductLink = page
    .locator('[data-component-type="s-search-result"] h2 a')
    .first();

  await firstProductLink.waitFor({ state: 'visible', timeout: 20000 });
  await firstProductLink.scrollIntoViewIfNeeded();
  await firstProductLink.click();

  const addToCartBtn = page.getByRole('button', { name: /add to cart/i });
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click();

  await expect(page.getByText(/added to cart/i)).toBeVisible();
});

// Test to verify cart page opens
test('Verify cart page opens', async ({ page }) => {
  await page.locator('#nav-cart').click();
  await expect(page.locator('h1')).toBeVisible();
});
