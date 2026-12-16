
import { ro } from '@faker-js/faker'
import{test, expect, Page} from '@playwright/test'


test('Table handling with checkbox', async({page})=>{

    await page.goto('https://vinothqaacademy.com/webtable/')
    await page.setViewportSize({width: 1920, height: 1050 })

    await page.waitForLoadState('networkidle')
    
    const email:string = 'jessica.taylor@example.com'
    const rows = await page.locator('#myTable > thead + tbody tr')
    const checkbox = await page.locator('input[type="checkbox"]')
 
    for(let i=0; i<await rows.count(); i++){
        const row = await rows.nth(i)
        if((await row.innerText()).includes(email)){

            const rowSelect = await row.locator(checkbox);
            await rowSelect.scrollIntoViewIfNeeded()
            await rowSelect.check();
            await expect(rowSelect).toBeChecked()
            break
        }
    }
    await page.waitForTimeout(3000)
})


test('Table handling with edit button', async({page})=>{

    await page.goto('https://qaautomationlabs.com/testing/web-table.php')
    await page.setViewportSize({width: 1920, height: 1050 })

    await page.waitForLoadState('networkidle')
    
    const table = await page.locator('#dataTable')
    const rows = await table.locator('thead + tbody tr')
    const editBtn = await page.getByTitle('Edit')

    for(let i=0; i<await rows.count(); i++){

        const row = await rows.nth(i);

        if((await row.innerText()).includes('Rahul Sharma')){
            await row.locator(editBtn).scrollIntoViewIfNeeded()
            await row.locator(editBtn).click()
            break;
        }
    }

    await page.waitForTimeout(3000)
})