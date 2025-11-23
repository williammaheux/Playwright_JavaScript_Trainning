const {test}  = require('@playwright/test')

test.only('Browser Context-Validating Error login', async ({browser}) =>
{


    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log( await page.title());

    await userName.type("rahulshettyacademy");
    await page.locator("[type='password']").type("learning");
    await page.locator("#signInBtn").click();
    //wait until this locator shown up 
    await page.locator("[style*='block']")
    console.log( await page.locator("[style*='block']").textContent());
    await expect (page.locator("[style*='block']")).toContainText("Incorrect");
    //type - fill
    await userName.fill("");
    await useerName.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await page.locator(".card-body a").textContent());
});

test('Page Playwright Test', async ({page}) =>
{

    await page.goto("https://google.com");

});

test.only('Paage Playwright test', async ({page}) =>
{  
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});