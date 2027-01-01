import {test,expect} from "@playwright/test"


//syntax
/*test("title",()=>{

//steps

})*/

//fixture - global variable

test("verify title of page",async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")
let title:string= await page.title()
console.log("Title",title)

await expect(page).toHaveTitle("Automation Testing Practice")

})