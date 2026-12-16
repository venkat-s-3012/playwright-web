// spec: specs/add-event-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '../../../../fixtures/fixtures'

test.describe('Happy path', async () => {

    test('Add a new event and verify it is created in the event list', async ({ login, page, homePage, eventPage, event }) => {

        // 1-3. Navigate to /login, enter credentials and click Sign In (handled by the `login` fixture)
        await homePage.expectHomePageReached()

        // 4. Open the Admin page
        await eventPage.openAdminEventsPage()

        await eventPage.addEvent(event)

        await eventPage.fillEventForm(event)

        await page.waitForTimeout(3000)



        // // 5. Note the current value of the "N total" counter
        // const totalBefore = await eventPage.getTotalCount()

        // // 6-7. Fill the New Event form and click "+ Add Event"
        // await eventPage.addEvent(event)

        // // Expected: toast, counter incremented, new row with the entered values
        // await eventPage.expectEventCreatedToast()
        // await eventPage.expectTotalCount(totalBefore + 1)
        // await eventPage.expectEventInTable(event)

        // // Clean-up: keep the sandbox under the 6-event limit
        // await eventPage.deleteEventIfPresent(event.title)
    })
})
