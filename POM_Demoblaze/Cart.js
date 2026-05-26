import {test,expect} from '@playwright/test'

export class Cart{
    constructor(page){
        this.page=page
        this.cartlink=page.locator('.nav-link', { hasText: 'Cart' })
    }

    async goToCart(){
        await this.cartlink.click()
    }
}