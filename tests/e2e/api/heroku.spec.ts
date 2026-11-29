
import { test, expect, request } from '@playwright/test'
import { OrderApiUtils } from '../../../utils/ApiUtils'
import { faker, Faker } from '@faker-js/faker';

const BOOKING_URL = 'https://restful-booker.herokuapp.com/booking'

let apiUtils: OrderApiUtils;

const loginPayload = {
    username: "admin",
    password: "password123"
}

const bookingPayload = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 50, max: 2000 }),
    depositpaid: true,
    bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01"
    },
    additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Lunch', 'Dinner', 'Late checkout', 'Airport transfer'])
}

const partialPayload = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName()
}

const updatePaylod = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 50, max: 2000 }),
    depositpaid: true,
    bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01"
    },
    additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Lunch', 'Dinner', 'Late checkout', 'Airport transfer'])
}

let apiContext:any

test.beforeAll(async () => {
    apiContext = await request.newContext()
    apiUtils = new OrderApiUtils(apiContext, loginPayload)

})

test('Authentication', async () => {
    await apiUtils.getToken()
})

test('Create Booking', async () => {
    const bookingId = await apiUtils.createBooking(bookingPayload)
    console.log(`Booking ID: ${bookingId.bookingId}`)
})

test('Get Booking Details', async () => {
    const bookingId = await apiUtils.createBooking(bookingPayload)
    const bookingDetails:any = await apiUtils.getBookingDetails(bookingId.bookingId)
    console.log('Booking Details:', bookingDetails)
    await expect(typeof bookingDetails.firstname).toBe('string')
})

test('Update Booking Details', async()=>{
    const responseBody = await apiUtils.updateBookingDetails(bookingPayload, updatePaylod)
    console.log(bookingPayload)
    console.log(responseBody)
    await expect(responseBody).toEqual(updatePaylod)
})

test('Update fName and lName only', async()=>{
    const responseBody = await apiUtils.partialUpdateBookingDetails(bookingPayload, partialPayload)
    console.log(responseBody)
    console.log(partialPayload)
    await expect.soft(responseBody.firstname).toBe(partialPayload.firstname)
    await expect(responseBody.lastname).toBe(partialPayload.lastname)
})

test('Delete Booking Details', async()=>{
    const booking = await apiUtils.createBooking(bookingPayload)
    const response = await apiUtils.deleteBookingDetails(booking.bookingId, booking.token)

    await expect(response.status()).toBe(201)
    const afterDelete = await apiContext.get(`${BOOKING_URL}/${booking.bookingId}`)
    await expect(afterDelete.status()).toBeGreaterThan(400)
})