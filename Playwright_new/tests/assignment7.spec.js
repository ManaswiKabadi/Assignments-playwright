import { test, expect } from '@playwright/test';

test('Assignment 7 - Wait Strategies & Dynamic Elements', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');

  // Wait for element to be enabled
  const enableAfterBtn = page.locator('#enableAfter');
  await expect(enableAfterBtn).toBeEnabled();

  // Wait for element to be visible
  const visibleAfterBtn = page.locator('#visibleAfter');
  await expect(visibleAfterBtn).toBeVisible();

  // Validate color change
  const colorChangeBtn = page.locator('#colorChange');

  // Wait until color changes (class gets added)
  await expect(colorChangeBtn).toHaveClass(/text-danger/);
});
