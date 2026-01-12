import {test , expect } from '@playwright/test';

test.describe('Assignment 1 Tests', () => {

    test('Test Case : Basic Navigation & Assertions', async ({ page }) => {
        await page.goto('https://example.com');
        await expect(page).toHaveTitle('Example Domain');
        const heading = page.locator('h1');
        await expect(heading).toHaveText('Example Domain');
        await expect(page).toHaveURL('https://example.com/');
        await page.screenshot({ 
            path: 'example_com_homepage.png',
            fullPage: true 
        });
    });
         });