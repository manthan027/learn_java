import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

test('verify the app.vwo login page', async ({ page }) => {

    await allure.epic('VWO Login Page');
    
    await page.goto('https://app.vwo.com/#/login');
    await page.locator('#login-username').fill('manthan');
    await page.locator('#login-password').fill('wrong password');
    await page.locator('#js-login-btn').click();

    // Verify that the login fails and an error message is displayed
    const errorAlert = page.locator('#js-notification-box-msg');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toHaveText('Your email, password, IP address or location did not match');

    // Keep the browser open for 20 seconds
    // await new Promise(resolve => setTimeout(resolve, 20000));

});