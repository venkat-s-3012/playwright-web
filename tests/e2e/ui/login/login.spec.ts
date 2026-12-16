import { Page } from '@playwright/test'
import { valid, invalid } from '../../../../test-data/login.data';
import { test, expect } from '../../../../fixtures/fixtures'
import { readCsvFile } from '../../../../utils/csvUtils';
import path from 'node:path';



test.describe('Login Page', async () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateToLoginPage();
    })

    test.describe('UI', async () => {
        test('@smoke - Should reach login page', async ({ loginPage, page }) => {
            test.info().annotations.push({type: 'jira', })
            await expect(page).toHaveURL('/login')
        })

        test('@smoke - Verify SignIn button present', async ({ loginPage, page }) => {
            await loginPage.expectSignInBtnPresent()
        })

        test('@smoke - Verify SignIn Btn enabled by default', async ({ loginPage, page }) => {
            await loginPage.expectSignInBtnEnabled()
        })
    })

    test.describe('Authentication', async () => {

        test('@smoke - Login with valid credentials', async ({ loginPage, homePage, page }) => {
            await loginPage.login('venkat@learning.com', 'Venkat@2000')
            await homePage.expectHomePageReached()
            await page.context().storageState({path: 'Auth/user2.josn'})
            await homePage.doLogOut()
        })

        // Data-driven: one isolated test (fresh context) per CSV row
        const invalidData = readCsvFile('test-data/invalid_credentials.csv')
        for (const data of invalidData) {
            test(`@smoke - Login with Invalid credentials: ${data.email}`, async ({ loginPage, page }) => {
                await loginPage.login(data.email, data.password)
                await loginPage.expectSignInError()
            })
        }
    })
})