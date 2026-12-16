import{test, Page, Locator} from '@playwright/test'
import { BasePage } from './base.page'


export class BookingPage extends BasePage{

    readonly bookingTitle: Locator;

    constructor(page:Page){
        super(page)
        this.bookingTitle = page.getByRole('heading', {name:'My Bookings', level:1})
    }

    async expectMyBookingTitleVisible():Promise<void>{
        await this.expectVisible(this.bookingTitle)
    }
}