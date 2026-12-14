import { test, expect } from '@playwright/test';

test('test to verify user is able to select the drop down value', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    // verify home page is visible successfully
    await expect(page.locator("//img[@src='/static/images/home/logo.png']")).toBeVisible();

    await page.getByRole('link', { name: 'Signup / Login' }).click();
    console.log("Login or signup page opened successfully");

    const button = page.getByRole('link', { name: 'submit' });
    button.isVisible();
    console.log("Signup page is visible");

    const email = await page.locator('//input[@name="name"]').fill('Manthan');
    console.log('Enter email successfully');

    const pwd = await page.locator('//input[@data-qa="signup-email"]').fill('manthank027+72@gmail.com');
    console.log('Enter password successfully');

    await page.getByRole('button', { name: 'Signup' }).click();
    console.log("Signup successfully");

    const dropDownDate = page.locator('//select[@id="days"]');
    const dropDownMonth = page.locator('//select[@id="months"]');
    const dropDownYear = page.locator('//select[@id="years"]');

    await dropDownDate.selectOption({ value: '14' });
    console.log('Enter date');
    await dropDownMonth.selectOption({ label: 'February' });
    console.log('Select month');
    await dropDownYear.selectOption({ value: '2002' });
    console.log('Select year');

    await new Promise(() => { });

});