import {expect} from '@playwright/test'

export class Wiki_Home{
    constructor(page){
        this.page=page
        this.searchbar=page.locator('#searchInput')
        this.infobox=page.locator("table.infobox")
        

    }
    async navigatetoWiki(){
        await this.page.goto("https://www.wikipedia.org/")
        await expect(this.page).toHaveTitle("Wikipedia")

    }
    async search(Text){
        const name=await this.searchbar.fill(Text)
        await this.page.locator('.suggestions-dropdown .suggestion-link').nth(0).click()
        await expect(this.page.locator('#firstHeading')).toHaveText(Text)
        await expect(this.page.locator('.vector-pinnable-header-label:has-text("Contents")')).toBeVisible()
        await expect(this.page.locator('#vector-toc-pinned-container #vector-toc')).toBeVisible()

    }

    async contentclick(contentText,expectedURL){
        const contentItem=await this.page.locator('#vector-toc a').filter({ hasText: contentText })
        await contentItem.click()
        //await expect(this.page).toHaveURL(`https://en.wikipedia.org/wiki/Playwright_(software)#${expectedURL}`)
        await expect(this.page).toHaveURL(expectedURL)
    }

    async selectfirstpara(content){
        const firstparatext=await this.page.locator('div.mw-heading:has(#Debugging_features) + p').textContent()
        console.log(firstparatext)

    }
    async getinformationfromInfoBox(label){
        await expect (this.infobox).toBeVisible()
        const rowinfo= this.page.locator(`table.infobox tr:has(th:has-text('${label}'))`)
        return ( await rowinfo.locator('td').textContent())

    }

    async navigateinternallinks(linktext,expectedUrl){
        const link=this.page.locator('table.infobox').getByRole('link',{name:linktext})
        await link.click()
        await expect(this.page).toHaveURL(expectedUrl)
        await expect(this.page.locator('#firstHeading')).toHaveText(linktext)

    }

    async navigatebacktoPlaywright(expectedURL){
        await this.page.goBack()
        await expect(this.page).toHaveURL(expectedURL)
        await expect(this.page.locator('#firstHeading')).toHaveText('Playwright (software)')

    }
}