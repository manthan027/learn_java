# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo_site\Instagram_signup.spec.ts >> verify the signup functionality of instagram
- Location: tests\Demo_site\Instagram_signup.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Username' })

```

# Page snapshot

```yaml
- generic [ref=e13]:
  - main [ref=e22]:
    - generic [ref=e32]:
      - button "Back" [ref=e35] [cursor=pointer]
      - main [ref=e42]:
        - generic [ref=e45]:
          - img "Meta logo" [ref=e47]
          - generic [ref=e55]:
            - generic [ref=e56]: Get started on Instagram
            - generic [ref=e58]: Sign up to see photos and videos from your friends.
          - generic [ref=e63]:
            - generic [ref=e67]:
              - generic [ref=e68]: Mobile number or email
              - generic [ref=e78]:
                - textbox "Mobile number or email Mobile number or email" [ref=e79]: "9876543210"
                - generic: Mobile number or email
            - generic [ref=e81]:
              - text: You may receive notifications from us.
              - link "Learn why we ask for your contact information" [ref=e82] [cursor=pointer]:
                - /url: https://help.instagram.com/574047304429005
          - generic [ref=e86]:
            - generic [ref=e87]: Password
            - generic [ref=e97]:
              - textbox "Password Password Show password" [ref=e98]: Manthan@24
              - generic: Password
              - button "Show password" [ref=e100] [cursor=pointer]
          - generic [ref=e108]:
            - generic [ref=e112]:
              - generic [ref=e113]: Birthday
              - button "Click for more information about entering birthday" [ref=e116] [cursor=pointer]
            - group [ref=e125]:
              - combobox "Select Month" [ref=e129] [cursor=pointer]:
                - generic [ref=e130]: Month
              - combobox "Select Day" [ref=e137] [cursor=pointer]:
                - generic [ref=e138]: Day
              - combobox "Select Year" [ref=e145] [cursor=pointer]:
                - generic [ref=e146]: Year
          - generic [ref=e153]:
            - generic [ref=e154]: Name
            - generic [ref=e164]:
              - textbox "Name Full name Clear text" [active] [ref=e165]: Manthan
              - generic: Full name
              - button "Clear text" [ref=e168] [cursor=pointer]
          - generic [ref=e174]:
            - generic [ref=e175]: Username
            - generic [ref=e188]:
              - combobox "Username" [ref=e189]
              - generic: Username
          - generic [ref=e195]:
            - generic [ref=e198]:
              - text: People who use our service may have uploaded your contact information to Instagram.
              - link "Learn more" [ref=e199] [cursor=pointer]:
                - /url: https://www.facebook.com/help/instagram/261704639352628
              - text: .
            - generic [ref=e202]:
              - text: By tapping Submit, you agree to create an account and to Instagram's
              - link "Terms" [ref=e203] [cursor=pointer]:
                - /url: https://help.instagram.com/581066165581870
              - text: ","
              - link "Privacy Policy" [ref=e204] [cursor=pointer]:
                - /url: https://privacycenter.instagram.com/policy
              - text: and
              - link "Cookies Policy" [ref=e205] [cursor=pointer]:
                - /url: https://help.instagram.com/1896641480634370
              - text: .
            - generic [ref=e208]:
              - text: The
              - link "Privacy Policy" [ref=e209] [cursor=pointer]:
                - /url: https://privacycenter.instagram.com/policy
              - text: describes the ways we can use the information we collect when you create an account. For example, we use this information to provide, personalize and improve our products, including ads.
          - generic [ref=e212]:
            - button "Submit" [ref=e215] [cursor=pointer]
            - button "I already have an account" [ref=e221] [cursor=pointer]
  - main [ref=e231]:
    - main [ref=e241]:
      - generic [ref=e242]:
        - link "Meta" [ref=e244] [cursor=pointer]:
          - /url: https://about.meta.com/
        - link "About" [ref=e247] [cursor=pointer]:
          - /url: https://about.instagram.com/
        - link "Blog" [ref=e250] [cursor=pointer]:
          - /url: https://about.instagram.com/blog/
        - link "Jobs" [ref=e253] [cursor=pointer]:
          - /url: https://about.instagram.com/about-us/careers
        - link "Help" [ref=e256] [cursor=pointer]:
          - /url: https://help.instagram.com/
        - link "API" [ref=e259] [cursor=pointer]:
          - /url: https://developers.facebook.com/docs/instagram
        - link "Privacy" [ref=e262] [cursor=pointer]:
          - /url: /legal/privacy/
        - link "Terms" [ref=e265] [cursor=pointer]:
          - /url: /legal/terms/
        - link "Locations" [ref=e268] [cursor=pointer]:
          - /url: /explore/locations/
        - link "Instagram Lite" [ref=e271] [cursor=pointer]:
          - /url: /web/lite/
        - link "Contact Uploading & Non-Users" [ref=e274] [cursor=pointer]:
          - /url: https://www.facebook.com/help/instagram/261704639352628
        - link "Meta Verified" [ref=e277] [cursor=pointer]:
          - /url: https://about.meta.com/technologies/meta-verified/
      - generic [ref=e279]:
        - generic [ref=e282] [cursor=pointer]:
          - generic [ref=e283]:
            - generic [ref=e284]: English
            - img "Down chevron icon" [ref=e287]
          - combobox "Switch Display Language" [ref=e289]:
            - option "Afrikaans"
            - option "العربية"
            - option "Čeština"
            - option "Dansk"
            - option "Deutsch"
            - option "Ελληνικά"
            - option "English" [selected]
            - option "English (UK)"
            - option "Español (España)"
            - option "Español"
            - option "فارسی"
            - option "Suomi"
            - option "Français"
            - option "עברית"
            - option "Bahasa Indonesia"
            - option "Italiano"
            - option "日本語"
            - option "한국어"
            - option "Bahasa Melayu"
            - option "Norsk"
            - option "Nederlands"
            - option "Polski"
            - option "Português (Brasil)"
            - option "Português (Portugal)"
            - option "Русский"
            - option "Svenska"
            - option "ภาษาไทย"
            - option "Filipino"
            - option "Türkçe"
            - option "中文(简体)"
            - option "中文(台灣)"
            - option "বাংলা"
            - option "ગુજરાતી"
            - option "हिन्दी"
            - option "Hrvatski"
            - option "Magyar"
            - option "ಕನ್ನಡ"
            - option "മലയാളം"
            - option "मराठी"
            - option "नेपाली"
            - option "ਪੰਜਾਬੀ"
            - option "සිංහල"
            - option "Slovenčina"
            - option "தமிழ்"
            - option "తెలుగు"
            - option "اردو"
            - option "Tiếng Việt"
            - option "中文(香港)"
            - option "Български"
            - option "Français (Canada)"
            - option "Română"
            - option "Српски"
            - option "Українська"
        - generic [ref=e290]: © 2026 Instagram from Meta
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('verify the signup functionality of instagram', async ({ page }) => {
  4  | 
  5  |     await page.goto('https://www.instagram.com/accounts/emailsignup/?next=&hl=en');
  6  |     await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9876543210');
  7  |     await page.getByRole('textbox', { name: 'Password' }).fill('Manthan@24');
  8  |     await page.getByRole('textbox', { name: 'Full name' }).fill('Manthan');
> 9  |     await page.getByRole('textbox', { name: 'Username' }).fill('manthan@123466');
     |                                                           ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  10 | 
  11 | });
```