# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo_site\getBtTestId.spec.ts >> test to verify the login functionality
- Location: tests\Demo_site\getBtTestId.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://automationexercise.com/login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test to verify the login functionality', async ({ page }) => {
  4  | 
> 5  |     await page.goto('https://automationexercise.com/login');
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  6  | 
  7  |     await page.getByTestId('login-email').fill('manthan@gmail.com');
  8  |     await page.getByTestId('login-password').fill('manthan');
  9  |     await page.getByTestId('login-button').click();
  10 | 
  11 |     await expect(page.getByTestId('logout-button')).toBeVisible();
  12 | 
  13 |     await new Promise(() => { });
  14 | 
  15 | });
```