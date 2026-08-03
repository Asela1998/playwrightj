import {test,expect} from "@playwright/test"

//syntax:
/*
test("title",()=>{

//step1
//step2
//step3

})

*/

//fixture- global variable : page, browser


test("verify page title",async ({page})=>{

    await page.goto("https://www.mitesp.com/");

   // let title:string= page.title();
    console.log("Title:",await page.title());

    await expect(page).toHaveTitle("MIT");



})
