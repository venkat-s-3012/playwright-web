import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";
import { EventData } from "../test-data/eventData";


export class EventPage extends BasePage {
    // Public events listing (/events)
    readonly eventPageTitle: Locator;

    // Admin page (/admin/events) - New Event form
    readonly titleField: Locator;
    readonly descriptionField: Locator;
    readonly categoryField: Locator;
    readonly cityField: Locator;
    readonly venueField: Locator;
    readonly dateTimeField: Locator;
    readonly priceField: Locator;
    readonly seatsField: Locator;
    readonly urlField: Locator;
    readonly addEventBtn: Locator;

    // Admin page - All Events table
    readonly eventCreatedToast: Locator;
    readonly totalCounter: Locator;

    constructor(page: Page) {
        super(page)
        this.eventPageTitle = page.getByText('Upcoming Events', { exact: true })

        this.titleField = page.getByTestId('event-title-input')
        this.descriptionField = page.getByRole('textbox', { name: 'Describe the event…' })
        this.categoryField = page.getByLabel('Category*')
        this.cityField = page.getByRole('textbox', { name: 'City*' })
        this.venueField = page.getByRole('textbox', { name: 'Venue*' })
        this.dateTimeField = page.getByRole('textbox', { name: 'Event Date & Time*' })
        this.priceField = page.getByRole('spinbutton', { name: 'Price ($)*' })
        this.seatsField = page.getByRole('spinbutton', { name: 'Total Seats*' })
        this.urlField = page.getByRole('textbox', { name: 'Image URL (optional)' })
        this.addEventBtn = page.getByTestId('add-event-btn')

        this.eventCreatedToast = page.getByText('Event created!')
        this.totalCounter = page.getByText(/^\d+ total$/)
    }

    // ---------- helpers ----------

    /** Row of the "All Events" table that contains the given title. */
    eventRow(title: string): Locator {
        return this.page.getByRole('row', { name: title })
    }

    private async selectOption(locator: Locator, value: string): Promise<void> {
        await locator.selectOption(value)
    }

    /** Reads the number from the "N total" badge. */
    async getTotalCount(): Promise<number> {
        const text = await this.getText(this.totalCounter)
        return Number(text?.replace(/\D/g, ''))
    }

    // ---------- actions ----------

    async openAdminEventsPage(): Promise<void> {
        await this.navigateToUrl('/admin/events')
        await this.expectVisible(this.addEventBtn)
    }

    async fillEventForm(eventData: EventData): Promise<void> {
        await this.fillText(this.titleField, eventData.title)
        await this.fillText(this.descriptionField, eventData.description)
        await this.selectOption(this.categoryField, eventData.category)
        await this.fillText(this.cityField, eventData.city)
        await this.fillText(this.venueField, eventData.venue)
        await this.fillText(this.dateTimeField, eventData.dateTime)
        await this.fillText(this.priceField, eventData.price)
        await this.fillText(this.seatsField, eventData.seats)
        if (eventData.url) {
            await this.fillText(this.urlField, eventData.url)
        }
    }

    async clickAddEvent(): Promise<void> {
        await this.clickElement(this.addEventBtn)
    }

    /** Fills the form and submits it. */
    async addEvent(eventData: EventData): Promise<void> {
        await this.fillEventForm(eventData)
        await this.clickAddEvent()
    }

    /** Deletes the event row if it exists (used for test clean-up). */
    async deleteEventIfPresent(title: string): Promise<void> {
        const row = this.eventRow(title)
        if (await row.count() === 0) return
        await row.getByRole('button', { name: 'Delete' }).click()
        // The app asks for confirmation in an in-page "Delete this event?" dialog
        const confirmDialog = this.page.getByRole('dialog', { name: 'Delete this event?' })
        await this.clickElement(confirmDialog.getByRole('button', { name: 'Delete event' }))
        await expect(confirmDialog).toBeHidden()
        await expect(row).toHaveCount(0)
    }

    // ---------- assertions ----------

    async expectEventTitleVisible(): Promise<void> {
        await this.expectVisible(this.eventPageTitle)
    }

    async expectEventCreatedToast(): Promise<void> {
        await this.expectVisible(this.eventCreatedToast)
    }

    async expectTotalCount(count: number): Promise<void> {
        await expect(this.totalCounter).toHaveText(`${count} total`)
    }

    /** Verifies the new row columns: Title / Category / City / Date / Price / Seats / Actions. */
    async expectEventInTable(eventData: EventData): Promise<void> {
        const row = this.eventRow(eventData.title)
        await expect(row).toHaveCount(1)
        const cells = row.getByRole('cell')
        await expect(cells.nth(0)).toHaveText(eventData.title)           // no "Featured" badge
        await expect(cells.nth(1)).toHaveText(eventData.category)
        await expect(cells.nth(2)).toHaveText(eventData.city)
        await expect(cells.nth(3)).toHaveText(eventData.displayDate)
        await expect(cells.nth(4)).toHaveText(eventData.displayPrice)
        await expect(cells.nth(5)).toHaveText(eventData.displaySeats)
        await expect(row.getByRole('button', { name: 'Edit' })).toBeVisible()
        await expect(row.getByRole('button', { name: 'Delete' })).toBeVisible()
        await expect(row).not.toContainText('Read-only')
    }
}
