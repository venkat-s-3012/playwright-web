import{test, request, expect} from '@playwright/test'


const loginPayload = {
    email: "venkat@demo.com",
    password: "Venkat@2000"
}

const bookingPaylod = {
    eventId: 287,
    customerName: "Venkatesh",
    customerEmail: "venkat@demo.com",
    customerPhone: "9876543210",
    quantity: 2

}



test('generate auth token', async()=>{

    const apiContext = await request.newContext()
    const response = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {
            data: loginPayload,
            headers:{
                'Content-Type':'application/json',
            }
        }
    )

    await expect(response.status()).toBe(200)
    const jsonBody = await response.json()
    const token = await jsonBody.token;
    console.log(token)

    // const bookingResponse = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
    //     {
    //         data: bookingPaylod,
    //         headers:{
    //             'Authorization': `Bearer ${token}`,
    //             'Content-Type':'application/json'
    //         }
    //     }
    // )


    // expect(bookingResponse.status()).toBe(201)
    // console.log(await bookingResponse.json())

})