import{test,expect} from '@playwright/test';
test('home page loads', async ({page})=>{

await page.goto('https://www.qa-practice.com/');
await expect (page.locator('.logo_image')).toBeVisible();
await page.getByRole('link',{name:'Text area'}).click();
await page.getByLabel('text area',{name:'text_area'}).fill('hey');
await page.getByRole('button',{name:'submit'}).click();
await expect(page.getByText('hey')).toBeVisible();
await page.getByRole('link',{name:'Select input'}).click();
await page. locator('#choose_language').selectOption('Java');
//await expect(page.getByText('Java')).toBeVisible();
//lllll
})


///naveenSSSSS78676