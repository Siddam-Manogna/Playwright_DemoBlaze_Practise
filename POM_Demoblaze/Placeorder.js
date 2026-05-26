import {test,expect} from '@playwright/test'

export class Placeorder{
    constructor(page){
        this.page=page
        this.orderbtn=page.getByRole('button',{name:'Place Order'})
        this.name=page.locator('#name')
        this.country=page.locator('#country')
        this.city=page.locator('#city')
        this.credit_card=page.locator('#card')
        this.month=page.locator('#month')
        this.year=page.locator('#year')
        this.purchase=page.getByRole('button',{name:'Purchase'})
    }

    async placingorder(){
        await this.orderbtn.click()

    }

    async details(name,country,city,card,month,year){
        await this.name.fill(name)
        await this.country.fill(country)
        await this.city.fill(city)
        await this.credit_card.fill(card)
        await this.month.fill(month)
        await this.year.fill(year)
        await this.purchase.click()
        
    }

}