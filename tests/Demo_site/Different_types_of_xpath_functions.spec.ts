import {test, expect} from '@playwright/test';

test('test to verify the different types of xpath functions', async ({page}) => {

    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    await page.locator('//a[contains(@id,"make")]').click();
    let title = await page.title();
    expect(title).toBe('CURA Healthcare Service');

    await page.locator('//input[starts-with(@id,"txt-username")]').fill('John Doe');
    console.log("Username filled successfully");

    await page.locator('//input[starts-with(@id,"txt-password")]').fill('ThisIsNotAPassword');
    console.log("Password filled successfully");

    await page.locator('//button[@id="btn-login"]').click();
    console.log("Submit button clicked successfully");

    let new_title = await page.title();
    expect(new_title).toBe('CURA Healthcare Service');

});
