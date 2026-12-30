import {test,expect, Locator} from "@playwright/test"

test("verify locators",async ({page})=>{

//getByAltText()
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
//loop to click the button 5 times

for(let i=1;i<=5;i++){
    //let button:Locator = page.locator("//button[text()='START' or text()='STOP']")
    //let button = await page.locator("//button[@name='start']")
    //let button = page.locator("//button[@name='start' or @name='stop']")
    //let button = page.locator("//button[contains(@name,'st')]")
    let button = page.locator("//button[starts-with(@name,'st')]")

//click the button
    await button.click()

//wait for 2 seconds
    await page.waitForTimeout(2000)

}


})