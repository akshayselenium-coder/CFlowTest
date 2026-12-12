import {test} from '../fixtures/setupAndTeardown'
import {expect} from '@playwright/test'

test('Test2', async ({page1}) => {
    await page1.getByRole('link', { name: 'My Info' }).click();
    const dropdown1=await page1.locator(".oxd-select-wrapper").first();
    await dropdown1.click();
    await page1.getByText('Bahamian').click();
    await expect(dropdown1).toHaveText('Bahamian')

})
test('flipkart test', async({page})=>{
    await page.goto("https://www.flipkart.com/")
   await expect(page).toHaveURL("https://www.flipkart.com/")
   await page.goto("https://claude.ai/new")
})