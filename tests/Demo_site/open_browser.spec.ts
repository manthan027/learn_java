import { test } from '@playwright/test';

test('opens Google', async ({ page }) => {
  await page.goto('https://www.google.com');

  console.log(await page.title());
});