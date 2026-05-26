import {test,expect} from '@playwright/test'
import { Wiki_Home } from '../POM_Wiki/Wiki_Home'



test('Wiki E2E ', async({page})=>{
    const wikihome=new Wiki_Home(page)
    await wikihome.navigatetoWiki()
    await wikihome.search('Playwright (software)')
    await wikihome.contentclick('Debugging features',/Debugging_features/)
    await wikihome.selectfirstpara('Debugging_features')
    console.log(await wikihome.getinformationfromInfoBox('Stable release'))
    console.log(await wikihome.getinformationfromInfoBox('Type'))
    console.log(await wikihome.getinformationfromInfoBox('Website'))
    await wikihome.navigateinternallinks('TypeScript',/TypeScript/)
    await wikihome.navigatebacktoPlaywright(/Debugging_features/)




})