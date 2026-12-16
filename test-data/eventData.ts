export type EventCategory = 'Conference' | 'Concert' | 'Sports' | 'Workshop' | 'Festival'

interface EventDetails {
    title: string;
    description: string;
    category: EventCategory;
    venue: string;
    city: string;
    dateTime: string;
    price: string;
    seats: string;
    url: string;
}

/**
 * Test data for creating an event.
 * The title is suffixed with a timestamp so every run/test targets its own row.
 */
export class EventData implements EventDetails {

    title: string;
    description: string;
    category: EventCategory;
    venue: string;
    city: string;
    dateTime: string;   // value for the datetime-local input
    price: string;
    seats: string;
    url: string;        // optional image URL

    // Values as they are rendered in the "All Events" table
    readonly displayDate = '1 Jan 2027';
    readonly displayPrice = '$2,000';
    readonly displaySeats = '100/100';

    constructor() {
        this.title = `New Year Fest ${Date.now()}`
        this.description = 'Celebration event'
        this.category = 'Festival'
        this.venue = 'Time Square'
        this.city = 'New York'
        this.dateTime = '2027-01-01T20:00'
        this.price = '2000'
        this.seats = '100'
        this.url = ''
    }
}
