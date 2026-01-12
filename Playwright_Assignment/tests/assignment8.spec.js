import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecurePage } from '../pages/SecurePage';

test('Assignment 8 - Login using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const securePage = new SecurePage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(await securePage.isLoaded()).toContain('Secure Area');

  await securePage.logout();
  await expect(await loginPage.getFlashMessage()).toContain('You logged out');
});
