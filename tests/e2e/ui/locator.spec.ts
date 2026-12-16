import { test, expect, Page } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
})

test('get By Role', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('venkatesh')
    await page.waitForTimeout(3000)
})

test('get Button text', async({page})=>{
    const btns = await page.getByRole('heading', {name: 'Buttons'}).locator(page.getByRole('button'))
    console.log(await btns.allInnerTexts())
})

test('select checkbox', async({page})=>{
    const checkbox = await page.getByRole('checkbox', {name: ' Accept terms'})
    await checkbox.check()
    await expect(checkbox).toBeChecked()
})

test('dynamic btn', async({page})=>{
    const startBtn = await page.getByRole('button', {name:'START'})
    await startBtn.click()

    const stopBtn = await page.getByRole('button', {name: 'STOP'})
    await expect(stopBtn).toBeVisible()
    await stopBtn.click()
})


test.describe('event form', async()=>{


    test.beforeEach(async({page})=>{
        await page.goto('https://eventhub.rahulshettyacademy.com/admin/events')
        await page.waitForLoadState('domcontentloaded')
    })

    test('select value from dropdown', async({page}, testInfo)=>{

        await page.getByPlaceholder('you@email.com').fill('venkat@demo.com')
        await page.getByPlaceholder('••••••').fill('Venkat@2000')
        await page.getByRole('button', {name: 'Sign In'}).click()
        await page.waitForLoadState('domcontentloaded')

        await page.getByTestId('nav-events').click()
        const addEventBtn = await page.getByRole('button', {name: 'Add New Event'})
        await expect(addEventBtn).toBeVisible({timeout:2000})
        await addEventBtn.click()
        await page.waitForLoadState('domcontentloaded')

        const category = await page.locator('#category')
        await category.selectOption('Festival')
        await page.waitForTimeout(2000)

    })

})