
import { test as base, Page, expect } from '@playwright/test'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '../pages/home.page'
import { BookingPage } from '../pages/booking.page'
import { EventPage } from '../pages/event.page'
import { valid } from '../test-data/login.data'
import { EventData } from '../test-data/eventData'
import { APIUtils } from '../utils/apiUtils'
import { loginPayload } from '../test-data/login.data'


type TestFixture = {
    loginPage: LoginPage;
    homePage: HomePage;
    eventPage: EventPage;
    bookingPage: BookingPage;
    login: LoginPage;
    event: EventData;
    auth:string;
}

type workerFixture = {
    authToken: string;
}


export const test = base.extend<TestFixture, workerFixture>({

    loginPage: async({page}, use)=>{
        let loginPage = new LoginPage(page)
        await use(loginPage)
    },

    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page)
        await use(homePage)
    },

    eventPage: async ({ page }, use) => {
        let eventPage = new EventPage(page)
        await use(eventPage)
    },

    bookingPage: async ({ page }, use) => {
        let bookingPage = new BookingPage(page)
        await use(bookingPage)

    },

    authToken: [async({}, use)=>{
        const api = new APIUtils(loginPayload)
        const token = await api.createToken()
        await use(token)
    }, {scope: 'worker'}],

    auth: async({page, authToken}, use)=>{
        await page.addInitScript(value=>{
            window.localStorage.setItem('eventhub_token', value)
        }, authToken)
        await use(authToken)
    },

    login: async ({ page }, use) => {
        let loginPage = new LoginPage(page)
        await loginPage.navigateToUrl('/login')
        await loginPage.login(valid.email, valid.password)
        let homePage = new HomePage(page)
        await page.waitForLoadState('networkidle')
        await homePage.expectHomePageReached()
        await use(await loginPage)
        await homePage.doLogOut()
    },

    event: async({}, use)=>{
        const eventData = new EventData;
        await use(eventData)
    }

})

export { expect }