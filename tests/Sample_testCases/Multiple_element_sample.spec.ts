import {test, expect} from '@playwright/test';

test ('test to verify that user is able to select the multiple elements from page', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    const rightsidepanel = await page.locator('//div[@class="right-side-panel"]').allInnerTexts();
    console.log("Right side panel is visible");
    console.log(rightsidepanel.length);

    for(const linkText of rightsidepanel ) {
        if (linkText === 'My Account' )
            await page.getByRole('link', { name: 'My Account' }).click();
            console.log("My Account link is clicked");
            break;
    }

   // await  new Promise(() => { });

});
