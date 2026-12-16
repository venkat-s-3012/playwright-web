
import{test, request, expect} from '@playwright/test'

let token:any;
let bookingId:any;

const loginPaylod = {
    email: 'venkat@demo.com',
    password:'Venkat@2000'
}

const bookingPayload = {
    eventId: 284,
    customerName: "Venkatesh",
    customerEmail: "venkat@demo.com",
    customerPhone: "9876543210",
    quantity: 2

}

const API = 'https://api.eventhub.rahulshettyacademy.com/api'

// Log in once before the tests in this file so each test works even when run alone
test.beforeAll(async () => {
    const apiContext = await request.newContext()
    const response = await apiContext.post(`${API}/auth/login`, { data: loginPaylod })
    expect(response.status()).toBe(200)
    token = (await response.json()).token
    expect(token).toBeTruthy()
})

test('create token', async()=>{

    const apiContext = await request.newContext()

    const response = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {
            data: loginPaylod,
            headers:{
                'Content-Type': 'application/json'
                
            }
        }
    )
    await expect(response.status()).toBe(200)
    const json = await response.json()
    token = await json.token;
    console.log(token)
})

test('create booking id', async()=>{

    const apiContext = await request.newContext()

    const response = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
        {
            data: bookingPayload,
            headers:{
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        }
    )

    await expect(await response.status()).toBe(201)
    const json = await response.json()
    bookingId = json.data.id
    console.log(bookingId, json.data.bookingRef)
})