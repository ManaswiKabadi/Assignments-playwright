import { test, expect } from '@playwright/test';

test('Assignment 6 - iFrame Handling (Fixed)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');

  const frame = page.frameLocator('#mce_0_ifr');
  const editor = frame.locator('body');

  // Focus editor WITHOUT clicking (bypass TinyMCE overlay)
  await frame.locator('body').evaluate(el => el.focus());

  // Clear existing text using keyboard
  await page.keyboard.press('Control+A'); 
  await page.keyboard.press('Backspace');

  // Type new text
  await page.keyboard.type("Your content goes here.");

  // Verify text
  await expect(editor).toContainText('Your content goes here.');

  // Verify main page element
  await expect(page.locator('text=File')).toBeVisible();
});



test('Assignment 6 - Window Handling', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Click Here'),
  ]);

  await newPage.waitForLoadState();

  // Verify content in new window
  await expect(newPage.locator('h3')).toHaveText('New Window');

  // Close new window
  await newPage.close();
});
