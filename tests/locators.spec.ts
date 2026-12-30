//
import {test,expect, Locator} from "@playwright/test"

test("verify locators",async ({page})=>{

//getByAltText()
await page.goto("https://parabank.parasoft.com/parabank/index.htm")
const logo:Locator=page.getByAltText("ParaBank")
await expect(logo).toBeVisible();

//getByText()
const text:Locator=page.getByText("Customer Login")
await expect(text).toBeVisible()
await expect(page.getByText(/Customer\s+Login/i)).toBeVisible() //substrign and case insensitive "i"

//getByRole()
await page.getByRole("link",{name:"Register"}).click()
//await page.getByRole("link",{name:"About US"}).nth(0).click()//there are thwo about us so used nth(0)
await expect(page.getByText("Signing up is easy!")).toBeVisible()

//getByLabel
await page.locator('[id="customer.firstName"]').fill("Kiran");
await page.waitForTimeout(3000)


})

/* test("verify locators1",async ({page})=>{

//getByLabel()
await page.goto("https://practice.expandtesting.com/register")
await page.getByText('Username').fill("Test")
await page.getByText('Password').fill("Test123")
await page.getByText('Confirm Password').fill("Test123")
await page.waitForTimeout(3000)

}) */