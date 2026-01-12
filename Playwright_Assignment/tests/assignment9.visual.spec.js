import { test, expect } from '@playwright/test';

test('Assignment 9 - Full page visual comparison', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  await expect(page).toHaveScreenshot('homepage-full.png', {
    fullPage: true,
    maxDiffPixelRatio: 0.05
  });
});

test('Assignment 9 - Element visual comparison', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  const header = page.locator('h1');

  await expect(header).toHaveScreenshot('homepage-header.png', {
    maxDiffPixelRatio: 0.05
  });
});
