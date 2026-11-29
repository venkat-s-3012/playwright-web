import { fa, ne } from '@faker-js/faker';
import { test, expect, request } from '@playwright/test'
import { error } from 'node:console';
import { ApiUtils } from '../../../utils/ApiUtils'
import { environment } from '../../../config/environment';

const loginPayload = {
    email: environment.userName,
    password: environment.password
}

const fakePayload = {
    "success": true,
    "data": [],
    "pagination": {
        "total": 0,
        "page": 1,
        "limit": 10,
        "totalPages": 0
    }
}

const bookingPayload = {
    eventId: 284,
    customerName: "Kevin",
    customerPhone: "6382549875",
    customerEmail: "kv@greatest.com",
    quantity: 10
}

let response: any;

test.beforeAll(async () => {
    const apiContext = await request.newContext()
    const apiUitls = new ApiUtils(apiContext, loginPayload);
    response = await apiUitls.createOrder(bookingPayload)

})


test('@smoke-api Login API Response', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('eventhub_token', value)
    }, response.token)
  
    //await page.route('**/*.css', route=> route.abort())

    await page.goto('https://eventhub.rahulshettyacademy.com/')
    const logout = await page.getByRole('button', { name: 'Logout', exact: true })
    await expect(logout).toBeVisible()

    let booingApiUrl = 'https://api.eventhub.rahulshettyacademy.com/api/bookings?*'

    // Network Interception to mock the API response    
    await page.route(booingApiUrl, async route=>{
        const response = await page.request.fetch(route.request());
        let body = JSON.stringify(fakePayload)
        route.fulfill({response, body})
    })

    await page.getByTestId('nav-bookings').click()
    await page.waitForResponse(booingApiUrl)

    const noBookingText = await page.getByText('No bookings yet')
    await expect(noBookingText).toBeVisible()

    // const bookingRow = await page.getByTestId('booking-card')
    // console.log(await bookingRow.count())

    // for (let i = 0; i < await bookingRow.count(); i++) {

    //     const id = await bookingRow.nth(i).getByTestId('booking-id').textContent()
    //     if (id?.includes(`${response.bookingId}`)) {
    //         console.log(`Booking ID Present ${id}`)
    //         console.log(await bookingRow.nth(i).textContent())
    //         break
    //     }
    //     else {
    //         throw new Error('Booking ID not found')
    //     }
    // }

})

test('request interception', async({page})=>{

    await page.addInitScript(value => {
        window.localStorage.setItem('eventhub_token', value)
    }, response.token)

    page.on('request', request=> console.log(request.url()))
    page.on('response', response=> console.log(response.url(), response.status()))

    await page.route('**/*.{jpg,png,jpeg}', route=> route.abort())


    await page.goto('https://eventhub.rahulshettyacademy.com/')
    const logout = await page.getByRole('button', { name: 'Logout', exact: true })
    await expect(logout).toBeVisible()
 
    await page.getByTestId('nav-bookings').click()

    await page.route('https://api.eventhub.rahulshettyacademy.com/api/bookings/*',
        route=> route.continue({url: 'https://api.eventhub.rahulshettyacademy.com/api/bookings/75154'})
    )
    await page.getByRole('button', {name: 'View Details'}).first().click()
    await page.waitForTimeout(3000)

})


