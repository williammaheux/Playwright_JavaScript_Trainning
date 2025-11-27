import { test, expect } from '@playwright/test';

test('Playwright Special locators',async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/client")
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").check();
    await page.getByPlaceholder("Password").fill("4yGmAwkkfMR4HQU");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The form has been submitted successfully.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

});