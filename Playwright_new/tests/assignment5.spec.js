import { test, expect } from '@playwright/test';

test('Assignment 5 - Alerts Handling', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Handle JS Alert
  page.once('dialog', dialog => {
    expect(dialog.message()).toBe('I am a JS Alert');
    dialog.accept();
  });
  await page.click('text=Click for JS Alert');
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  // Handle JS Confirm
  page.once('dialog', dialog => {
    expect(dialog.message()).toBe('I am a JS Confirm');
    dialog.dismiss();
  });
  await page.click('text=Click for JS Confirm');
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  // Handle JS Prompt
  page.once('dialog', dialog => {
    dialog.accept('Playwright');
  });
  await page.click('text=Click for JS Prompt');
  await expect(page.locator('#result')).toHaveText('You entered: Playwright');
});

test('Assignment 5 - iFrame Handling', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');

  const editor = page
    .frameLocator('#mce_0_ifr')
    .locator('body');

  // Enable editing on TinyMCE body
  await editor.evaluate(el => {
    el.setAttribute('contenteditable', 'true');
  });

  // Focus editor
  await editor.focus();

  // Clear existing text
  await page.keyboard.press('Control+A'); // Meta+A on Mac
  await page.keyboard.press('Delete');

  // Type new text
  await page.keyboard.type('Iframe content validated');

  // Verify text
  await expect(editor).toContainText('Iframe content validated');
});




test('Assignment 5 - New Window Handling', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Click Here'),
  ]);

  await newPage.waitForLoadState();
  await expect(newPage.locator('h3')).toHaveText('New Window');
  await newPage.close();
});
