import {test,expect} from '@playwright/test'
import { AdditemsToCart} from '../POM_Demoblaze/AdditemsToCart'
import { Cart } from '../POM_Demoblaze/Cart'
import { Placeorder } from '../POM_Demoblaze/Placeorder'
import { Homepage } from '../POM_Demoblaze/Homepage'



test("DemoBlaze E2E",async({page})=>{
    //Homepage
    const homepage=new Homepage(page)
    await homepage.navigate()
    await homepage.homepagecategories('Laptops')
    await expect (page.locator('.card-title a').first()).toBeVisible()

    //AdditemsToCart

    const additemsToCart=new AdditemsToCart(page)
    await additemsToCart.selectproduct("Sony vaio i5")
    await expect (page.locator('h2.name')).toBeVisible()
    await additemsToCart.addToCart()
    //await page.waitForLoadState('domcontentloaded');
    //await additemsToCart.goBackToProducts()//Page is not loading while going back
    //await page.getByRole('link', { name: 'Home' }).click();
    //await page.goBack()
    await page.locator('#nava').click()
    await expect (page.locator('.card-title a').first()).toBeVisible()
    await homepage.homepagecategories('Laptops')
    await expect(page.getByText('Dell i7 8gb')).toBeVisible();
    //await expect (page.locator('.card-title a').first()).toBeVisible()
    await additemsToCart.selectproduct("Dell i7 8gb")
    await expect (page.locator('h2.name')).toBeVisible()
    await additemsToCart.addToCart()

    //Cart
    const cart=new Cart(page)
    await cart.goToCart()
    //await expect(page.locator("text=Products")).toBeVisible();
    //await page.waitForSelector('#tbodyid tr', { timeout: 10000 });
    await expect(page.locator('#tbodyid tr')).toHaveCount(2)
    const rows = page.locator('#tbodyid tr')
    const rowcount=await page.locator('#tbodyid tr').count()
    let total=0
    // Extract price of items and compare total
    for(let i=0;i<rowcount;i++){
        const pricetext=await rows.nth(i).locator('td').nth(2).textContent()
        total+=parseInt(pricetext.trim())
    }
    console.log(total)
    const uiTotal = parseInt(await page.locator('#totalp').textContent());
    expect(uiTotal).toBe(total);

   //Remove product
   const beforeCount = await rows.count()
   const productremove= rows.last().locator('td').nth(3).locator('a')
   await productremove.click()
   await expect(rows).toHaveCount(beforeCount - 1)



   //Reload Remaining items
   const reloadrows = page.locator('#tbodyid tr')
    const reloadrowcount=await page.locator('#tbodyid tr').count()
    let reloadtotal=0
    // Extract price of items and compare total
    for(let i=0;i<reloadrowcount;i++){
        const reloadpricetext=await reloadrows.nth(i).locator('td').nth(2).textContent()
        reloadtotal+=parseInt(reloadpricetext.trim())
    }
    console.log(reloadtotal)
    const reloaduiTotal = parseInt(await page.locator('#totalp').textContent());
    expect(reloaduiTotal).toBe(reloadtotal);

    //PlaceOrder
    const placeorder=new Placeorder(page)
    await placeorder.placingorder()
    await expect(page.locator('#orderModalLabel')).toBeVisible()
    await placeorder.details("Manu","India","Ongole","123346","March","2035")
    await expect(page.getByText("Thank you for your purchase!")).toBeVisible()
    await page.getByRole('button',{name:'OK'}).click()
    await expect(page.getByText('Thank you for your purchase!')).toBeHidden();
    await expect (page).toHaveURL(/index.html/)
})