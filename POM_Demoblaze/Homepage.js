import {test,expect} from '@playwright/test'

export class Homepage{
    constructor(page){
        this.page=page
        this.categoriesList=page.locator('.list-group #itemc')
    }

    async navigate(){
        await this.page.goto('https://www.demoblaze.com/')
    }

    async homepagecategories(item){
        await this.categoriesList.filter({hasText:item}).click()
        
        /*const itemcount=await this.categoriesList.count()
        for(let i=0;i<itemcount;i++){
            const text=await this.categoriesList.nth(i).textContent()
            if(text.trim()==item){
                await this.categoriesList.nth(i).click()
            }


        }*/
       
    }
}