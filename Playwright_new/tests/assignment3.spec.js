import { test, expect } from '@playwright/test';

test('Assignment 3 - Form Interactions', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  // Fill text fields
  await page.fill('#firstName', 'Manaswi');
  await page.fill('#lastName', 'Kabadi');
  await page.fill('#userEmail', 'manaswi@test.com');

  // Select radio button (Gender)
  await page.locator('label[for="gender-radio-2"]').click(); // Female

  // Fill mobile number
  await page.fill('#userNumber', '9876543210');

  // Select checkbox (Hobbies)
  await page.locator('label[for="hobbies-checkbox-1"]').click(); // Sports
  await page.locator('label[for="hobbies-checkbox-2"]').click(); // Reading

  // Select dropdown (State & City)
  await page.locator('#state').click();
  await page.locator('#react-select-3-option-0').click(); // NCR

  await page.locator('#city').click();
  await page.locator('#react-select-4-option-0').click(); // Delhi

  // Submit form
  await page.click('#submit');

  // Verify success modal
  await expect(page.locator('.modal-title')).toHaveText('Thanks for submitting the form');
});
