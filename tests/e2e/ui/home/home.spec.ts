import { from } from "node:stream/iter";
import { valid } from "../../../../test-data/login.data";
import { Page } from "@playwright/test";
import {test} from '../../../../fixtures/fixtures'



test.describe('HomePage Validations', ()=>{

    test.beforeEach(async ({page, login}) => {
    });

    test('@smoke - Verify navigation of explore event btn', async({page, homePage})=>{
        await homePage.clickExploreBtn();
        await page.waitForLoadState('load')
    })

    test('Verify Festival Event BookNow Button', async({page, homePage})=>{
        await homePage.clickFestivalBookNow();
        await page.waitForTimeout(5000)

    })

    test('Verify concert Event BookNow Button', async({page, homePage})=>{
        await homePage.clickConcertBookNow();
        await page.waitForTimeout(5000)

    })

    test('Verify conference Event BookNow Button', async({page, homePage})=>{
        await homePage.clickConferenceBookNow();
        await page.waitForTimeout(5000)

    })

})