import { test, expect } from '@playwright/test';

test('test to verify login with incorrect password and credential', async ({ page }) => {
    // 1. Navigate to url
    await page.goto('https://automationexercise.com');

    // 2. Verify that home page is visible successfully
    await expect(page.locator("//img[@src='/static/images/home/logo.png']")).toBeVisible();
    console.log("Home page is visible");

    // 3. Click on 'Signup / Login' button
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    console.log("Navigated to Login/Signup page");

    // 4. Verify 'Login to your account' is visible
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();

    // 5. Enter incorrect email address and password
    await page.locator('//input[@data-qa="login-email"]').fill('incorrect_user12345@example.com');
    await page.locator('//input[@data-qa="login-password"]').fill('wrongpassword123');
    console.log("Entered incorrect email and password");

    // 6. Click 'login' button
    await page.locator('//button[@data-qa="login-button"]').click();
    console.log("Clicked login button");

    // 7. Verify error 'Your email or password is incorrect!' is visible
    const errorMessage = page.locator('//p[contains(text(), "Your email or password is incorrect!")]');
    await expect(errorMessage).toBeVisible();
    console.log("Error message is visible:", await errorMessage.textContent());

});
