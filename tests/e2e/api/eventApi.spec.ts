import{test, expect} from '../../../fixtures/fixtures'



test('create event using fixtutre', async({createEvent, authentication})=>{
    const eventTile = await createEvent
    await authentication.goto('https://eventhub.rahulshettyacademy.com/events')
    const card = await authentication.getByTestId('event-card')
    await expect(card.first()).toBeVisible()
    const title = await card.filter({has: authentication.getByText(`${eventTile}`, {exact:true})})
    await expect(title).toBeVisible()

})