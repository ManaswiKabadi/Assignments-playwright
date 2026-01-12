import { test, expect } from '@playwright/test';

test('Assignment 4 - Web Table Operations', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');

  // Add a new record
  await page.click('#addNewRecordButton');

  await page.fill('#firstName', 'Manaswi');
  await page.fill('#lastName', 'Kabadi');
  await page.fill('#userEmail', 'manaswi@test.com');
  await page.fill('#age', '22');
  await page.fill('#salary', '50000');
  await page.fill('#department', 'QA');

  await page.click('#submit');

  // Verify record exists 
  const firstNameCell = page
    .locator('.rt-tbody')
    .getByText('Manaswi', { exact: true });

  await expect(firstNameCell).toBeVisible();

  // Edit the record
  await page.locator('#edit-record-4').click();
  await page.fill('#salary', '60000');
  await page.click('#submit');

  // Verify updated value
  await expect(page.locator('.rt-tbody')).toContainText('60000');

  // Delete the record
  await page.locator('#delete-record-4').click();

  // Verify record is deleted
  await expect(
    page.locator('.rt-tbody').getByText('Manaswi', { exact: true })
  ).toHaveCount(0);
});
