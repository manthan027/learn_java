import { test, expect } from '@playwright/test';

test('test to verify the existing user register as new user', async ({ page }) => {

    // navigate to url page
    await page.goto('http://automationexercise.com');
    console.log('Website is loaded successfully');

    await expect(page.locator('//img[@src="/static/images/home/logo.png"]')).toBeVisible();
    console.log('Home page is visible');

    await page.getByRole('link', { name: 'Signup / Login' }).click();
    console.log('Signup / Login page is visible');

    await page.locator('//input[@name="name"]').fill('Manyank');
    console.log('Enter user name');

    await page.locator('//input[@data-qa="signup-email"]').fill('manthank027+1@gmail.com');
    console.log('Enter the email address');

    await page.locator('//button[@data-qa="signup-button"]').click();
    console.log('Signup');


    const errorMessage = page.locator('//p[text()="Email Address already exist!"]');
    await expect(errorMessage).toBeVisible();
    console.log('Error message is visible');
});