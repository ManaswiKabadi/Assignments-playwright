import {test , expect } from '@playwright/test';

test.describe('Assignment 2 Tests', () => {

    test('Test Case : Login Automation & Error Handling', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login');
        await expect(page).toHaveTitle('The Internet');
        // login with invalid credentials
        await page.fill('#username', 'invalidUser');
        await page.fill('#password', 'invalidPass');
        await page.click('button[type="submit"]');
        const errorMessage = page.locator('#flash');
        await expect(errorMessage).toContainText('Your username is invalid!');
        
        // login with valid credentials
        await page.fill('#username', 'tomsmith');
        await page.fill('#password', 'SuperSecretPassword!');
        await page.click('button[type="submit"]');
        const successMessage = page.locator('#flash');
        await expect(successMessage).toContainText('You logged into a secure area!');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');

        //logout and verify navigation back to login page
        await page.click('a[href="/logout"]');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
        await expect(page).toHaveTitle('The Internet');
    });
         });