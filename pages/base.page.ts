import { fi, th, ur } from "@faker-js/faker";
import { Locator, Page, expect } from "@playwright/test";


export class BasePage{

    constructor(protected page: Page){
        this.page = page
    }

    async navigateToUrl(url:string){
        await this.page.goto(url)
    }

    async getPageTitle(){
        return await this.page.title()
    }

    async clickElement(locator: Locator):Promise<void>{
        await locator.click()
    }

    async fillText(locator:Locator, value:string):Promise<void>{
        await locator.fill(value)
    }

    async getText(locator: Locator):Promise<string | null>{
        return await locator.textContent()
    }

    async getInnerText(locator: Locator):Promise<string | null>{
        return await locator.innerText()
    }

    async expectVisible(locator:Locator){
        await expect(locator).toBeVisible()
    }

    async expectEnabled(locator:Locator){
        await expect(locator).toBeEnabled()
    }

    async expectDisabled(locator:Locator){
        await expect(locator).toBeDisabled()
    }

    async getInputValue(locator:Locator):Promise<string | null>{
        return await locator.inputValue()
    }

    async takePageScreenshot(name:string){
        await this.page.screenshot({path: `./screenshots/${name}`})
    }

    async takeElementScreenshot(locator: Locator, name:string){
        await locator.screenshot({path: `./screenshots/${name}`})
    }

    async takeFullPageScreenshot(name:string){
        await this.page.screenshot({path: `./screenshots/${name}`, fullPage:true})
    }

    async selectChekbox(locator:Locator):Promise<void>{
        await locator.check()
        await expect(locator).toBeChecked()
    }

    async unSelectCheckbox(locator:Locator):Promise<void>{
        await locator.uncheck()
        await expect(locator).not.toBeChecked()
    }

    async uploadFiles(files:string[]){
        await this.page.on('filechooser', async file=>{
            file.setFiles([`./downloads/${files}`])
        })
    }

    async setOffline(value: boolean){
        await this.page.context().setOffline(!value)
    }

    async scrollToElement(locator:Locator){
        await locator.scrollIntoViewIfNeeded();
    }

}
