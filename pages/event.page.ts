import{Locator, Page, request} from '@playwright/test';
import { BasePage } from './base.page';
import { ApiUtils } from '../utils/ApiUtils';
import { loginPayload } from '../test-data/login.data';



export class EventPage extends BasePage{

    readonly addEventBtn: Locator;
    readonly eventTab: Locator;

    constructor(page: Page){
        super(page)

        this.addEventBtn = page.getByRole('button', {name: 'Add New Event'})
        this.eventTab = page.getByRole('link', {name: 'Events', exact:true})

    }

    async expectAddEventBtnVisible():Promise<void>{
        await this.expectVisible(this.addEventBtn)

    }

    async navigateToNewEventForm():Promise<void>{
        await this.doClick(this.addEventBtn)
    }

    async navigateToEventsPage(){
        await this.doClick(this.eventTab)
        await this.page.waitForLoadState('load')
    }

    async loginAndGoToEventsPage(){
        const apiContext = await request.newContext()
        const apiUtils = new ApiUtils(apiContext, loginPayload)
        const token = await apiUtils.getToken()
        await apiContext.dispose()
        await this.page.addInitScript(value=>{
            window.localStorage.setItem('eventhub_token', value)

        } ,token)
        await this.navigateToUrl('https://eventhub.rahulshettyacademy.com')
        await this.navigateToEventsPage();
    }

}