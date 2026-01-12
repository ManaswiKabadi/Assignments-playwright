import { test, expect } from '@playwright/test';

test('Assignment 5 - Drag and Drop', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

  const boxA = page.locator('#column-a');
  const boxB = page.locator('#column-b');

  // Ensure elements are visible
  await expect(boxA).toBeVisible();
  await expect(boxB).toBeVisible();

  // Verify initial state
  await expect(boxA.locator('header')).toHaveText('A');
  await expect(boxB.locator('header')).toHaveText('B');

  // Get positions AFTER visibility
  const boxABounding = await boxA.boundingBox();
  const boxBBounding = await boxB.boundingBox();

  // Safety check (very important)
  if (!boxABounding || !boxBBounding) {
    throw new Error('Bounding box not found');
  }

  // Perform drag and drop
  await page.mouse.move(
    boxABounding.x + boxABounding.width / 2,
    boxABounding.y + boxABounding.height / 2
  );
  await page.mouse.down();

  await page.mouse.move(
    boxBBounding.x + boxBBounding.width / 2,
    boxBBounding.y + boxBBounding.height / 2
  );
  await page.mouse.up();

  // Verify swapped positions
  await expect(boxA.locator('header')).toHaveText('B');
  await expect(boxB.locator('header')).toHaveText('A');
});

test('Assignment 5 - Keyboard Inputs', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/key_presses');

  const result = page.locator('#result');

  await page.keyboard.press('Enter');
  await expect(result).toContainText('ENTER');

  await page.keyboard.press('Escape');
  await expect(result).toContainText('ESCAPE');

  await page.keyboard.press('Tab');
  await expect(result).toContainText('TAB');

  await page.keyboard.press('ArrowLeft');
  await expect(result).toContainText('LEFT');

  await page.keyboard.press('ArrowDown');
  await expect(result).toContainText('DOWN');
});

