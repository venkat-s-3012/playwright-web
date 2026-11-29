import { da } from "@faker-js/faker";
import { expect } from "@playwright/test";

const API_BASE_URL = 'https://restful-booker.herokuapp.com/auth'
const BOOKING_URL = 'https://restful-booker.herokuapp.com/booking'


class OrderApiUtils{

    apiContext: any;
    loginPayload: any;

    constructor(apiContext:any, loginPayload:any){
        this.apiContext = apiContext,
        this.loginPayload = loginPayload

    }

    async getToken(){
        const response = await this.apiContext.post(API_BASE_URL,
            {
                data: this.loginPayload,
                headers:{
                    'Content-Type':'application/json'
                }
            }
        )
        await expect(response.ok()).toBeTruthy()
        const responseBody = await response.json()
        let token = await responseBody.token;
        console.log(token)
        await expect(typeof token).toBe('string')
        return token
    }

    async createBooking(bookingPlaylod:any){
        let response:any = {}
        response.token = await this.getToken()

        const bookingResponse = await this.apiContext.post(BOOKING_URL,
            {
                data: bookingPlaylod,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }
            }
        )
        await expect(bookingResponse.ok()).toBeTruthy()
        const responseBody = await bookingResponse.json()
        response.bookingId = await responseBody.bookingid
        return response
    }

    async getBookingDetails(bookingId:any){
        
        const responseBookingDetails = await this.apiContext.get(`${BOOKING_URL}/${bookingId}`,
        )
        await expect(responseBookingDetails.status()).toBe(200)
        const responseBody = await responseBookingDetails.json()
        return responseBody
    }

    async updateBookingDetails(bookingPaylod:any, updatePaylod:any){
       const booking:any = await this.createBooking(bookingPaylod)
       const response = await this.apiContext.put(`${BOOKING_URL}/${booking.bookingId}`,
        {
            data: updatePaylod,
            headers:{
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${booking.token}`
            }
        }
       )
       await expect(response.status()).toBe(200)
       const responseBody = await response.json()
       return responseBody
    }

    async partialUpdateBookingDetails(bookingPayload:any, partialPayload:any){
        const booking = await this.createBooking(bookingPayload);

        const response = await this.apiContext.patch(`${BOOKING_URL}/${booking.bookingId}`,
            {
                data: partialPayload,
                headers:{
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${booking.token}`
                }
            }
        )
        await expect(response.status()).toBe(200)
        const responseBody = await response.json()
        return responseBody
    }

    async deleteBookingDetails(bookingId?:any, token?:any){
        const response = await this.apiContext.delete(`${BOOKING_URL}/${bookingId}`,
           {
            headers:{
                'Cookie': `token=${token}`
            }
           } 
        )
        return response

    }
}

export{OrderApiUtils}