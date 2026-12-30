import {test,expect} from "@playwright/test"


test("verify url of page",async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")
let url:string= await page.url()
console.log("URL: ",url)

await expect(page).toHaveURL(/practice/)

})