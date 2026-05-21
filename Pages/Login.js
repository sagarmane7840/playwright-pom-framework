class LoginPage {
    constructor(page) {
        this.page = page
        this.username = page.getByPlaceholder('Username')
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.loginbutton = page.getByRole('button')

    }

    async loginapplication() {
          await this.username.fill('standard_user')
          await this.password.fill('secret_sauce')
          await this.loginbutton.click()

       // await this.page.fill(this.username, "standard_user")
        //await this.page.fill(this.password,"secret_sauce")
        //await this.page.click(this.loginbutton)

    }
}
module.exports=LoginPage;