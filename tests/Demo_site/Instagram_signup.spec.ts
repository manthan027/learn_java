import { test, expect } from '@playwright/test';

test('verify the signup functionality of instagram', async ({ page }) => {

    await page.goto('https://www.instagram.com/accounts/emailsignup/?next=&hl=en');
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9876543210');
    await page.getByRole('textbox', { name: 'Password' }).fill('Manthan@24');
    await page.getByRole('textbox', { name: 'Full name' }).fill('Manthan');
    await page.getByRole('textbox', { name: 'Username' }).fill('manthan@123466');

});