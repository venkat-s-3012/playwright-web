import {test} from '../../../../fixtures/fixtures'
import { EventPage } from '../../../../pages/event.page';

test.describe('Events Page', ()=>{

    let eventPage: EventPage;

    test.beforeEach(async({page, login, homePage})=>{
        eventPage = new EventPage(page)
        await homePage.clickExploreBtn();
    })

    test('@smoke - Verify AddEvent Button is visible', async({page})=>{
        await eventPage.expectAddEventBtnVisible();
    })

    test('@smoke - Verify navigation of AddEvent btn', async({page})=>{
        await eventPage.navigateToNewEventForm();
    })




})