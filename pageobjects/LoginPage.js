class LoginPage {

constructor(page) 
{
  this.signInbutton= page.locator("[value='Login']");
  this.userName= page.locator("#userEmail");
  this.password= page.locator("#userPassword");
}

validLogin()
{
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill(password);
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
}



