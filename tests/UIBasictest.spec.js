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
    //console.log(await page.locator(".card-body a").first().textContent());
    //onsole.log(await page.locator(".card-body a").nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();

    console.log(allTitles);
});

test('Page Playwright Test', async ({page}) =>
{

    await page.goto("https://google.com");

});

test('UI Controls', async ({page}) =>
{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotestsky").last().isChecked());
    await page.locator(".radiotestsky").last().toBeChecked();
    await page.locator("#terms").click();
    await expect (page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms")).isChecked().toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
});

test('@Child windows hadl', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

const [newPage]=Promise.all([

    context.waitForEvent('page'),
    documentLink.click(),
    ])

    const  text = await newPage.locator(".red").textContent();
     const arrayText = text.split("@");
     const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    await page.locator("#username").type(domain);
    await page.pause();
    console.log(await page.locator("#username").textContent());
});