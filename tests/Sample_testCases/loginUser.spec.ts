import { test, expect } from '@playwright/test';

test('test to verify the login flow', async ({ page }) => {

    await page.goto('https://automationexercise.com');
    const url = page.url();
    // await expect(url).toHaveURL('https://automationexercise.com');

    const login = page.getByRole('link', { name: 'login' });
    login.isVisible();
    console.log('login button is visible');
    login.click();

    await page.locator('//input[@data-qa="login-email"]').pressSequentially('manthank027+2@gmail.com');
    console.log("Enter email");
    await page.locator('//input[@data-qa="login-password"]').fill('Asdf$#@!');
    console.log("Enter password");
    await page.locator('//button[@data-qa="login-button"]').click();
    console.log("Login");

});