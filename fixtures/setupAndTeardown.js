import {test as base} from '@playwright/test';

export const test = base.extend({page1: async({page},use) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder('Username').fill("Admin")
    await page.getByPlaceholder('Password').fill("admin123")
    await page.getByRole('button', { name: 'Login' }).click()
    await use(page)
    await page.locator('.oxd-userdropdown-name').click();
   // await page.getByRole('menuitem', { name: 'Logout' }).click();
   await page.getByText('Logout').click();
   
}})