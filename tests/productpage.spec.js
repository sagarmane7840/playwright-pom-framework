const {test, expect}=require('@playwright/test')
const LoginPage=require("../Pages/Login")
const ProductPage=require("../Pages/product")

test('verify product page', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const loginPage=new LoginPage(page)
    await loginPage.loginapplication();      
    const productPage=new ProductPage(page)
    //await expect(page).toHaveURL(inventory)
    await expect(productPage.producttitle).toBeVisible();

})