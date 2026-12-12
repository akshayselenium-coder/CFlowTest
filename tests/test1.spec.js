import {test} from '../fixtures/setupAndTeardown'
import {expect} from '@playwright/test'

test('Test1', async ({page1}) => {
    await page1.getByRole('link', { name: 'Leave' }).click();
    await page1.locator(".oxd-select-wrapper").first().click();
    await page1.getByText('CAN - FMLA').click();
    
})
test('normal test',async({page})=>
{
    await page.goto("https://www.google.com/")
    await page.locator("#ti6dpd").fill("Akshay kumar")
    await page.getByText("akshay kumar age").click()
    // this is for testing purpose
    //this is again for testing purpose
    //this is current branch
    //this is feature branch
    // this is main branch=> remote
})


