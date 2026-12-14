import { test, expect } from '@playwright/test';

test('test to verify the login functionality of naveen', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    const email = page.locator('//input[@name="email"]');
    const pwd = page.locator('//input[@name="password"]');
    const login = page.locator('//input[@type="submit"]');

    await email.fill('manthan@gmail.com');
    await pwd.fill('manthan');
    await login.click();

    await expect(page.locator('div.alert')).toHaveText('Warning: No match for E-Mail Address and/or Password.')

});