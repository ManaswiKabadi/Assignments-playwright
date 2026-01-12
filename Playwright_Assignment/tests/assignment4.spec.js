import { test, expect } from '@playwright/test';

test('Assignment 4: Handling Multiple Elements', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/challenging_dom');

  const rows = page.locator('table tbody tr');

  // Count total number of rows 
  const rowCount = await rows.count();
  console.log('Total rows in table:', rowCount);

  // Verify table has exactly 10 rows
  expect(rowCount).toBe(10);

  //  Extract values from first column
  const firstColumnValues = await page
    .locator('table tbody tr td:nth-child(1)')
    .allTextContents();

  console.log('First column values:', firstColumnValues);

  // Click "edit" for a specific row
  const targetRow = page.locator('table tbody tr', {
    hasText: firstColumnValues[0]   // dynamic row selection
  });

  await targetRow.locator('a', { hasText: 'edit' }).click();
});
