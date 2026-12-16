import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage{

    readonly homeTab: Locator;
    readonly logOutBtn: Locator;
    readonly myBookingBtn: Locator;
    readonly browseEventBtn: Locator;
    readonly exploreEventBtn: Locator;

    constructor(page: Page){
        super(page)
        this.homeTab = page.getByRole('link', {name: 'Home', exact: true})
        this.logOutBtn = page.getByRole('button', {name: 'Logout', exact:true})
        this.myBookingBtn = page.getByRole('button', {name: 'My Bookings'})
        this.browseEventBtn = page.getByRole('link', {name: 'Browse Events →'})
        this.exploreEventBtn = page.getByRole('button', {name:'Explore All Events'})
    }

    async expectHomePageReached(){
        await this.expectVisible(this.homeTab)
    }

    async doLogOut(){
        await this.clickElement(this.logOutBtn)
    }

    async clickBrowseEvent(){
        await this.clickElement(this.browseEventBtn)
    }

    async clickMyBooking(){
        await this.clickElement(this.myBookingBtn)
    }

    async expectBrowseEventBtnVisible(){
        await this.expectVisible(this.browseEventBtn)
    }

    async expectMyBookingBtnVisible(){
        await this.expectVisible(this.myBookingBtn)
    }

    async expectExploreEventBtnVisible(){
        await this.scrollToElement(this.exploreEventBtn)
        await this.expectVisible(this.exploreEventBtn)
    }
}