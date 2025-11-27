const {test, expect} = require('@playwright/test');

test('Calendar validations', async ({page}) => 
{
    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const exceptedList = [monthNumber, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractice/#/offers");

    await page.locator("#.react-date-picker_inputGroup").click();
    await page.locator(".react-calendar_navigation__label").click();
    await page.getBytest(year).click();
    await locator(".react-calendar_year-view_months_month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();

    const inputs = page.locator(".react-date-picker_inputGroup__input");

    for(let i=0; i < await inputs.count(); i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toContain(exceptedList[i]);
    }
});
