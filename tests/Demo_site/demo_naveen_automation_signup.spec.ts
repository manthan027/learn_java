import { test, expect } from '@playwright/test';

test('test to verify signup functionality', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole('link', { name: 'Continue' }).click();

    const fname = await page.locator('//input[@name="firstname"]').fill('manthan');
    console.log("Enter first name");
    const lname = await page.locator('//input[@name="lastname"]').fill('kothari');
    console.log("Enter last name");
    const email = await page.locator('//input[@id="input-email"]').fill('test@gmail.com');
    console.log("Enter email id");
    const phone = await page.locator('//input[@id="input-telephone"]').fill('777980987');
    console.log("Enter phone number");
    const password = await page.locator('//input[@id="input-password"]').fill('test@1234');
    console.log("Enter password");
    const passwordconfirm = await page.locator('//input[@id="input-confirm"]').fill('test@1234');
    console.log("Enter password confirm");
    await page.locator('//input[@type="radio" and @name = "newsletter" and @value="0"]').click();
    console.log("Select radio button");

    const title = page.locator('//img[@title="naveen opencart"]');
    title.isVisible();
    console.log("Title is visible");
    await page.locator('//input[@type="checkbox"]').check();
    console.log("Terms and conditions");
    await page.locator('//input[@type="submit"]').click();


    await new Promise(() => { });

});
