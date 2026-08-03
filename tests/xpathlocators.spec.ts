import {test, expect, Locator } from "playwright/test";

test("xpath demo in playwright", async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

//absolute xpath -logo
const absolutelogo:Locator =page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
await expect(absolutelogo).toBeVisible();


//relative xpath -logo
const relativelogo:Locator =page.locator("//img[@alt='Tricentis Demo Web Shop']");
await expect(relativelogo).toBeVisible();




}) 