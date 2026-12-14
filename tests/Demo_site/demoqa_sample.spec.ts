import { test, expect } from '@playwright/test';

test('test to verify the signup functioality', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');
    console.log('Page loaded demoqa website');
    await page.getByRole('textbox', { name: 'Full Name' }).fill('Manthan');
    console.log('Enter username');

    await page.getByRole('textbox', { name: 'name@example.com' }).fill('manthan@gmail.com');
    console.log('Enter the email');

    await page.getByRole('textbox', { name: 'Current Address' }).fill('Pune Maharashtra');
    console.log('Enter the address');

    await page.locator('#permanentAddress').fill('Pune Maharashtra');
    console.log('Enter the permanent address');

    await page.getByRole('button', { name: 'Submit' }).click();
    console.log('Submit button clicked');

    const url = await page.url();
    console.log(url);
    expect(url).toBe('https://demoqa.com/text-box');

    await new Promise(() => { });

});
