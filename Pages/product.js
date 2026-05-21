class ProductPage {

    constructor(page){

        this.page = page

        this.producttitle = page.getByText('Sauce Labs Backpack', { exact: true })

        this.addtocartbutton = page.locator('#add-to-cart-sauce-labs-backpack')

    }

    async verifyproductpage(){

        await this.producttitle.isVisible()

    }

}

module.exports = ProductPage;





