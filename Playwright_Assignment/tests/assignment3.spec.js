import { test, expect } from '@playwright/test';

test.describe('Assignment3', () => {

  test('Handle dynamic loading and proper waiting strategies', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.getByRole('button', { name: 'Start' }).click();

    const helloText = page.locator('#finish h4');
    await expect(helloText).toBeVisible();  
    await expect(helloText).toHaveText('Hello World!');

    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
    await page.getByRole('button', { name: 'Start' }).click();

    await page.waitForSelector('#finish h4', { state: 'visible' });
    await expect(page.locator('#finish h4')).toHaveText('Hello World!');
  });

});
