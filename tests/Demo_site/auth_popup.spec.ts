import { test, expect } from '@playwright/test';

test('test to verify user is getting auth popup', async ({ page }) => {

    // Page wont be loaded and you will get popup
    await page.goto('https://the-internet.herokuapp.com/basic_auth');

});