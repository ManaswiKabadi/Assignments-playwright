import{test ,expect} from '@playwright/test';
test.describe('Assignment2',() => {

    test('Test Case : Handle form inputs and submissions', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('h2')).toHaveText('Secure Area');

    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');

    }); 
    
    
    test('Test Case : Invalid login attempt', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.getByLabel('Username').fill('invalidUser');
    await page.getByLabel('Password').fill('invalidPass');
    await page.getByRole('button', { name: 'Login' }).click();
    const errorMessage = page.locator('#flash');
    await expect(errorMessage).toContainText('Your username is invalid!');
    });
});