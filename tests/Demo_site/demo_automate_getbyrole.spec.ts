import{ test, expect } from '@playwright/test';

test ('verify the getrole method',async ({ page })=>{

await page.goto('https://katalon-demo-cura.herokuapp.com/#appointment');
await page.getByRole('link', {name: 'Make Appointment'}).click();
await page.getByRole('textbox', {name: 'username'}).last().fill('John Doe');
await page.getByRole('textbox', {name: 'password'}).last().fill('ThisIsNotAPassword');
await page.getByRole('button', {name: 'Login'}).click();
await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');

});