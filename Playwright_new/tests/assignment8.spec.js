import { test, expect } from '@playwright/test';

test('Assignment 8 - Search & Filter Functionality', async ({ page }) => {
  await page.goto('https://www.opencart.com/index.php?route=marketplace/extension');

  const searchInput = page.locator('input[name="filter_search"]');

  // Wait for search box initially
  await expect(searchInput).toBeVisible();

  // Search for an extension
  await searchInput.fill('SEO');
  await searchInput.press('Enter');

  // Validate search applied using URL
  await expect(page).toHaveURL(/filter_search=SEO/);

  // Clear search by navigating back to default page
  await page.goto('https://www.opencart.com/index.php?route=marketplace/extension');

  // Validate default list (URL reset)
  await expect(page).not.toHaveURL(/filter_search=/);
});
