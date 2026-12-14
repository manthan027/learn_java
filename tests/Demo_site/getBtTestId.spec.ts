import { test, expect } from '@playwright/test';

test('test to verify the login functionality', async ({ page }) => {

    await page.goto('https://automationexercise.com/login');

    await page.getByTestId('login-email').fill('manthan@gmail.com');
    await page.getByTestId('login-password').fill('manthan');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('logout-button')).toBeVisible();

    await new Promise(() => { });

});