const { test, expect } = require('@playwright/test');

test('Client App Login Otherway', async ({page}) => {

    const email = "wil.yam@live.fr";
    const productName = "Zara Coat 3";
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your password").type("4yGmAwkkfMR4HQU");
    await page.getByRole("button",{name : "Login"}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator(".card-body").filter({hasText:"Zara Coat 3"}).getByRole("button",{name : "Add To Cart"}).click();

    await page.getByRole("listitem").getByRole('button',{name : "Cart"}).click();

    await page.locator("div li").first().waitFor();
    await expect(page.locator("h3:has-text('Zara Coat 3')")).toBeVisible();

    await page.getByRole("button",{name : "Checkout"}).click();

    await page.getByPlaceholder("Select Country").pressSequentally("ind");

    await page.getByRole("button",{name : "India"}).nth().click();
    await page.getBytext("Place Order").click();

    await expect(page.getByText("Thank you for your order.")).toBeVisible();
});
