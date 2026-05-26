import {test,expect} from '@playwright/test'

export class AdditemsToCart{
    constructor(page){
        this.page=page
        this.productlist=page.locator('.hrefch')
        this.addToCartbtn=page.getByText('Add to cart')
    }
    async selectproduct(productname){
        await this.productlist.filter({hasText:productname}).click()
    }

    async addToCart(){
        await expect(this.addToCartbtn).toBeVisible();
        /*this.page.on('dialog',async dialog=>
        {
            console.log(dialog.message())
            await dialog.accept()
        })
        await this.addToCartbtn.click()*/
        const [dialog] = await Promise.all([
        this.page.waitForEvent('dialog'),
        this.addToCartbtn.click()
        ]);
        console.log(dialog.message());
        await dialog.accept()

         
    }

   async goBackToProducts() 
   {
    for (let i = 0; i < 2; i++) {
        await this.page.goBack();
        await this.page.waitForLoadState('load');
        if (await this.page.locator('.card-title a').first().isVisible()) {
            break;
        }
    }
   }



}