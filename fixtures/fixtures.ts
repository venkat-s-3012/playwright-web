import{test as base, expect, Page, request} from '@playwright/test'
import { valid } from '../test-data/login.data'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '../pages/home.page'
import { EventPage } from '../pages/event.page'
import { tr } from '@faker-js/faker'
import { ApiUtils } from '../utils/ApiUtils'

const EVENT_API = 'https://api.eventhub.rahulshettyacademy.com/api/events'

const loginPayload = {
    email: "venkat@learning.com",
    password: "Venkat@2000"
}

type MyFixtures = {
    login: LoginPage;
    loginPage: LoginPage;
    homePage: HomePage;
    eventPage: EventPage;
    authentication: Page;
    createEvent: ApiUtils;
}

type MyWorkerFixture = {
    workerScope: string;
}

export const eventPlaylod = {
  title: "Global QA summit",
  description: "A premier technology conference.",
  category: "Conference",
  venue: "Bangalore International Centre",
  city: "Bangalore",
  eventDate: "2026-12-30T09:00:00.000Z",
  price: 1500,
  totalSeats: 500,
  imageUrl: "https://media.istockphoto.com/id/1189420934/photo/helpful-businesswoman-assists-conference-attendees.jpg"
}

export const test = base.extend<MyFixtures, MyWorkerFixture>({

    login: async({page}, use)=>{

        const loginPage = new LoginPage(page)
        await loginPage.navigateToUrl('/login')
        await loginPage.fullScreen(1512, 949);
        await loginPage.login(valid.email, valid.password);

        const home = new HomePage(page);
        await home.expectHomeTabVisible();

        await use(loginPage)

        await home.logOut();
        console.log('Logged out successfully')

    },

    authentication: async({page}, use)=>{
        await page.goto('https://eventhub.rahulshettyacademy.com/login')
        await page.getByPlaceholder('you@email.com').fill(loginPayload.email)
        await page.getByRole('textbox', {name: 'password'}).fill(loginPayload.password)
        await page.getByRole('button', {name: 'Sign In'}).click()
        const homeBtn = await page.getByText('Home', {exact:true})
        await expect(homeBtn).toBeVisible();
        await use(page)

    },

    createEvent: async({}, use)=>{
        const apiContext = await request.newContext();
        const apiUtils = new ApiUtils(apiContext, loginPayload)
        let token = await apiUtils.getToken()
        console.log(token)
        const response = await apiContext.post(EVENT_API,
            {
                data: eventPlaylod,
                headers:{
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        )
        await expect(response.ok()).toBeTruthy()
        const responseJosn = await response.json()
        const eventTitle = await responseJosn.data.title
        console.log(eventTitle)
        await use(eventTitle)

    },

    

    loginPage: async({page}, use)=>{
        await use(new LoginPage(page))
    },

    homePage: async({page}, use)=>{
        await use(new HomePage(page))
    },

    eventPage: async({page}, use)=>{
        await use(new EventPage(page))
    },

    workerScope: [async({}, use)=>{
        console.log('Create User Profile')

        await use('')

        console.log('Delete Profile')

    }, {scope: 'worker'}]

})

export{expect} from '@playwright/test'


































