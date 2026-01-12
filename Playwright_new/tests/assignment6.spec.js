import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Assignment 6 - File Upload (Herokuapp)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  const filePath = path.join(__dirname, 'testfile.txt');
  fs.writeFileSync(filePath, 'Playwright file upload test');

  await page.setInputFiles('#file-upload', filePath);
  await page.click('#file-submit');

  await expect(page.locator('#uploaded-files')).toHaveText('testfile.txt');
});

test('Assignment 6 - File Download (DemoQA)', async ({ page }) => {
  await page.goto('https://demoqa.com/upload-download');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#downloadButton'),
  ]);

  const downloadPath = await download.path();
  expect(downloadPath).not.toBeNull();
});
