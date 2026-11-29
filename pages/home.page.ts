import{Page, Locator} from '@playwright/test'
import { BasePage } from './base.page'
import { th } from '@faker-js/faker';

export class HomePage extends BasePage{

    readonly homeTab: Locator;
    readonly exploreEventBtn: Locator;
    readonly logOutBtn: Locator;
    readonly bookNowBtn: Locator;
    readonly festivalCard: Locator;
    readonly concertCard: Locator;
    readonly conferenceCard: Locator;

    constructor(page: Page){
        super(page)

    this.homeTab = page.getByText('Home', {exact:true})
    this.exploreEventBtn = page.getByRole('button', {name: 'Explore All Events'})
    this.logOutBtn = page.getByRole('button', {name: 'Logout'})
    this.bookNowBtn = page.getByTestId('book-now-btn')
    this.festivalCard = page.getByRole('article').filter({ has: page.getByText('Festival', { exact: true }) });
    this.concertCard = page.getByRole('article').filter({has: page.getByText('Concert', {exact:true})})
    this.conferenceCard = page.getByRole('article').filter({has:page.getByText('Conference', {exact:true})})
    
    }

    async expectHomeTabVisible():Promise<void>{
        await this.expectVisible(this.homeTab)
    }

    async clickExploreBtn():Promise<void>{
        await this.scrollToElement(this.exploreEventBtn)
        await this.doClick(this.exploreEventBtn)
    }

    async logOut():Promise<void>{
        await this.doClick(this.logOutBtn)
    }

    async clickFestivalBookNow():Promise<void>{
        await this.festivalCard.locator(this.bookNowBtn).click()

    }

    async clickConcertBookNow():Promise<void>{
        await this.concertCard.locator(this.bookNowBtn).click()
    }

    async clickConferenceBookNow():Promise<void>{
        await this.conferenceCard.locator(this.bookNowBtn).click()
    }


    


}