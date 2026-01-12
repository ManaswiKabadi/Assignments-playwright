import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Assignment 9 - Login using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  // Login
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  // Verify success
  const message = await loginPage.getMessage();
  expect(message).toContain('You logged into a secure area!');

  // Logout
  await loginPage.logout();

  // Verify logout
  await expect(page).toHaveURL(/login/);
});
