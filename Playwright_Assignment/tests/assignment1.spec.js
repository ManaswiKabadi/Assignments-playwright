import {test , expect} from '@playwright/test';

test.describe('Assignment1',() => {
    
    test('Test Case : Navigate to Form Authentication Page', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/');

    await page.getByRole('link', { name: 'Form Authentication' }).click();

    await expect(page.locator('h2')).toHaveText('Login Page');

    await page.screenshot({ 
        path: 'screenshots/login-page.png',
        fullPage: true,
     });

     const headingtext = await page.locator('h2').textContent();
     console.log('Heading Text:', headingtext);
    });  
});   