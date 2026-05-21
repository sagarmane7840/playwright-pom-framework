const {test, expect}=require('@playwright/test')
const LoginPage=require("../Pages/Login")
test ('Test Log in ', async ({page})=>{
   await page.goto("https://www.saucedemo.com/") 
   const loginPage = new LoginPage(page)
   await loginPage.loginapplication

});
