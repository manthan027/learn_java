import { test, expect } from '@playwright/test';

test('Test to verify user is able to fill contact us form', async ({ page }) => {

    // Navigate to url
    await page.goto('https://automationexercise.com');

    // verify home page is visible successfully
    await expect(page.locator('//img[@src="/static/images/home/logo.png"]')).toBeVisible();
    console.log('Home page is visible');

    await page.getByRole('link', { name: 'Contact us' }).click();
    console.log('Contact us link is clickable');

    await expect(page.url()).toBe("https://automationexercise.com/contact_us");
    console.log('Contact us page is loaded successfully');

    await page.locator('//input[@name="name"]').fill('Manthan');
    console.log('Enter the name');

    await page.locator('//input[@name="email"]').fill('manthank027+1@gmail.com');
    console.log('Enter the email address');

    await page.locator('//input[@name="subject"]').fill('The is demo subject');
    console.log('Enter the subject');

    await page.locator('//textarea[@id="message"]').fill('This is empty message');
    console.log('Enter the message');

    await page.locator('//input[@name="upload_file"]').click();
    console.log('upload file');

    await page.locator('//input[@name="submit"]').click();
    console.log('submit');


});