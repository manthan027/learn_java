import { test, expect } from '@playwright/test';

test('Test to verify user is able to logout successfully', async ({ page }) => {

    // navigate to homepage url
    await page.goto('http://automationexercise.com');

    // Homepage should be visible 
    await expect(page.locator('//img[@src="/static/images/home/logo.png"]')).toBeVisible();
    console.log("Home page is visible");

    // Click on signup / login button
    const signbtn = page.getByRole('link', { name: 'Signup / Login' });
    await expect(signbtn).toBeVisible();
    signbtn.click();
    console.log("Signup / Login page is clickable");

    // Enter correct email address and password
    await page.locator('//input[@data-qa="login-email"]').fill('manthank027@gmail.com');
    console.log('Email id is entered successfully');

    await page.locator('//input[@data-qa="login-password"]').fill('Asdf$#@!');
    console.log('Password is entered successfully');

    await page.locator('//button[@data-qa="login-button"]').click();
    console.log("click login button");



});