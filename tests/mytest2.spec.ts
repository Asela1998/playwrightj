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


test("verify page URL",async ({page})=>{

    await page.goto("https://www.mitesp.com/");

    let url:string=await page.url();
    console.log("Url:",url);

    await expect(page).toHaveURL(/tes/);



})
