import { test, expect } from '@playwright/test';

test('test to verify the registeration', async ({ page }) => {


    //    let browser : Browser  =  await chromium.launch({ headless:false});
    //    let context = await browser.newContext();
    //    let page : Page = await context.newPage();
    // Launch browser & navigate to below url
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

    const pwd = await page.locator('//input[@data-qa="signup-email"]').fill('manthank027+2@gmail.com');
    console.log('Enter password successfully');

    await page.getByRole('button', { name: 'Signup' }).click();
    console.log("Signup successfully");

    await page.locator('//input[@id="id_gender1"]').click();
    console.log("Selected a title as Mr")

    await page.locator('//input[@id="password"]').fill("Asdf$#@!");
    console.log("Enter the password");

    await page.locator('//input[@name="newsletter"]').click();
    console.log("News letter")

    await page.locator('//input[@name="optin"]').click();
    console.log("Optional");

    await page.getByRole('textbox', { name: "first_name" }).fill("Manthan");
    console.log("Enter the first name");

    await page.getByRole('textbox', { name: "last_name" }).fill('kothari');
    console.log("Enter the last name");

    await page.getByRole('textbox', { name: "company" }).fill('abcxyz');
    console.log("Enter the company name");

    await page.getByRole('textbox', { name: "address1" }).fill('Pune');
    console.log("Enter the address");

    await page.getByRole('textbox', { name: "address2" }).fill('Maharashtra');
    console.log("Enter the second address");

    await page.getByRole('textbox', { name: "city" }).fill('Pune');
    console.log("Enter the city");

    await page.getByRole('textbox', { name: "state" }).fill('Maharashtra');
    console.log("Enter the state");

    await page.getByRole('textbox', { name: "zipcode" }).fill('411001');
    console.log("Enter the zipcode");

    await page.getByRole('textbox', { name: "mobile_number" }).fill('9876543210');
    console.log("Enter the mobile number");

    const crtbtn = page.getByRole('button', { name: "Create Account" });
    await crtbtn.isVisible();
    console.log("create account page is visible");
    await crtbtn.click();
    console.log("Account created successfully");

    await page.getByRole('link', { name: 'Continue' }).click();
    console.log("Continue");

    await page.getByRole('link', { name: 'Delete Account' }).click();
    console.log("Delete Account");

    await new Promise(() => { });

});