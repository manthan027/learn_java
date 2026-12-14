import { test, expect } from '@playwright/test';

test('verify the sauce demo website', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    console.log("enter username");
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    console.log("enter password");
    await page.getByRole('button', { name: 'Login' }).click();
    console.log("click on login button");

    const url = await page.url();
    console.log(url);
    await expect(url).toBe('https://www.saucedemo.com/inventory.html');

});
