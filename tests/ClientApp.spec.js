const { test, expect } = require('@playwright/test')

// test.only('Browser Context-Validating Error login', async ({browser}) =>
// {


//     const context = await browser.newContext();
//     const page = await context.newPage();
//     const userName = page.locator("#username");
//     const signIn = page.locator("#signInBtn");
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     console.log( await page.title());

//     await userName.type("rahulshettyacademy");
//     await page.locator("[type='password']").type("learning");
//     await page.locator("#signInBtn").click();
//     //wait until this locator shown up 
//     await page.locator("[style*='block']")
//     console.log( await page.locator("[style*='block']").textContent());
//     await expect (page.locator("[style*='block']")).toContainText("Incorrect");
//     //type - fill
//     await userName.fill("");
//     await useerName.fill("rahulshettyacademy");
//     await signIn.click();
//     console.log(await page.locator(".card-body a").textContent());
// });

// test('Page Playwright Test', async ({page}) =>
// {

//     await page.goto("https://google.com");

// });

// test.only('Paage Playwright test', async ({page}) =>
// {  
//     await page.goto("https://google.com");
//     console.log(await page.title());
//     await expect(page).toHaveTitle("Google");

// });

test('Client App Login', async ({page})) => 
{
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("#userEmail").type("wil.yam@live.fr");
    await page.locator("#userPassword").type("4yGmAwkkfMR4HQU");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
   const count = await products.count();
   for(let i=0; i < count; i++)
    {
    if (await products.nth(i).locator("b").textContent() === "Zara Coat 4") {
        await products.nth(i).locator("text= Add To Cart").click();
        break;
     }
   // Zara coat 4
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").waitFor();
   await expect(page.locator("h3:has-text('Zara Coat 4')")).toBeVisible();
    await page.locator("text=Checkout").click();

    await page.locator("[placeholder*='Country']").pressSequentally("ind");
    await page.locator("[placeholder*='Country']").type("ind");
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    for (let i=0; i < optionsCount; i++)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    expect(page.locator(".user__name [type='text']").first()).toHaveText("Wil Mah");
    await expect(page.locator(".user__name [type='text']").first()).toHaveText("Wil Mah");
    await page.locator (".action__submit").click();
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody tr").waitFor();
    const rows = page.locator("tbody tr");

    for(let i=0; i < await rows.count(); i++)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent()
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first.click();
            await rows.nth(i).locator("button").first().click();
            break;
    }
    const orderIdDetails = await page.locator(".order-details h3").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
};