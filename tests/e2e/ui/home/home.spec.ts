import { test} from '../../../../fixtures/fixtures'


test.describe('HomePage', async () => {

    test.describe('UI', async () => {

        test.beforeEach(async ({auth, homePage, page }) => {
            await page.goto('https://eventhub.rahulshettyacademy.com/')
        })

        test('@smoke - Event btn should be visible', async ({ homePage }) => {
            await homePage.expectBrowseEventBtnVisible();
        })

        test('@smoke - My booking btn should be visible', async ({ homePage }) => {
            await homePage.expectMyBookingBtnVisible();
        })

        test('@smoke - Explore event btn should be visisble', async ({ homePage }) => {
            await homePage.expectExploreEventBtnVisible();
        })
        
    })

    test.describe('Navigation', async()=>{
        test.beforeEach(async ({auth, homePage, page }) => {
            await page.goto('https://eventhub.rahulshettyacademy.com/')
        })

        test('@smoke - Should navigate to the Event page', async({page, homePage, eventPage})=>{
            await homePage.clickBrowseEvent()
            await eventPage.expectEventTitleVisible()
            await page.waitForTimeout(2000)
        })

        test('@smoke - Should navigate to the My Booking screen', async({page, homePage, bookingPage })=>{
            await homePage.clickMyBooking()
            await bookingPage.expectMyBookingTitleVisible()
            await page.waitForTimeout(2000)

        })
    })

})