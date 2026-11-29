import { test, expect, request, APIRequestContext, Page } from '@playwright/test'


let BASE_URL = 'https://eventhub.rahulshettyacademy.com';

let LOGIN_API = 'https://api.eventhub.rahulshettyacademy.com/api/auth/login'

let EVENTS_LIST = 'https://api.eventhub.rahulshettyacademy.com/api/events'

let BOOKING_API = 'https://api.eventhub.rahulshettyacademy.com/api/bookings'


let token: any;


const YAHOO_USER = {
    email: 'venkat@yahoo.com',
    password: 'Venkat@2000'
}

const GMAIL_USER = {
    email: 'venkatqa@gmail.com',
    password: 'Venkat@2000'
}



async function loginAS(page: Page, loginPlayload: any) {
    const apiContext = await request.newContext();
    const response = await apiContext.post(LOGIN_API,
        {
            data: loginPlayload
        }
    )

    await expect(response.ok()).toBeTruthy()
    const responseJson = await response.json();
    token = await responseJson.token;
    await apiContext.dispose()

    await page.addInitScript(value => {
        window.localStorage.setItem('eventhub_token', value)
    }, token)
    return token
}


test('mock request', async ({ page }) => {
    //Login with yahoo
    let token_yahoo = await loginAS(page, YAHOO_USER)

    //Fetch Event id
    const apiContext = await request.newContext();
    const response = await apiContext.get(EVENTS_LIST,
        {
            headers: {
                'Authorization': `Bearer ${token_yahoo}`
            }
        }
    )

    await expect(response.ok()).toBeTruthy()
    const responseJson = await response.json()
    const eventId = responseJson.data[0].id

    //Create booking order via API
    const bookingPayload = {
        eventId: eventId,
        customerName: "Yahoo user",
        customerPhone: "6382549875",
        customerEmail: "yahoouser@email.com",
        quantity: 1
    }

    const bookingIdResponse = await apiContext.post(BOOKING_API,
        {
            data: bookingPayload,
            headers: {
                'Authorization': `Bearer ${token_yahoo}`
            }
        }
    )
    const responseJsonBooking = await bookingIdResponse.json()
    const bookingIdYahoo = responseJsonBooking.data.id

    // Login via Gmail
    let token_gmail = await loginAS(page, GMAIL_USER)

    await page.addInitScript(value => {
        window.localStorage.setItem('eventhub_token', value)
    }, token_gmail)

    //Mock booking id
    await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${bookingIdYahoo}`, { waitUntil: 'networkidle' })

    const accesDeniedText = await page.getByText('Access Denied')
    const notAuthorizedText = await page.getByText('You are not authorized to view this booking.', {exact:true})
    await expect(accesDeniedText).toBeVisible()
    await expect(notAuthorizedText).toBeVisible()

})