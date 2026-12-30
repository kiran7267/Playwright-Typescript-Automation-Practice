import {test, expect, Locator} from "@playwright/test"

test("verify locators",async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

//1. absolute xpath
const logo:Locator = page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")
await expect(logo).toBeVisible()

//2. relative xpath
const logor:Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']")
await expect(logor).toBeVisible()

//3. contains()
/* const product:Locator = page.locator("//h2/a[contains(@href,'computer')]")
const productCount:number = await product.count()
expect(productCount).toBeGreaterThan(0)
console.log("computer products count",productCount)

console.log("text content of first product",await product.first().textContent())//textContent() works on only single web element   
console.log("text content of second product",await product.nth(1).textContent())//index starts from zero    
console.log("text content of third product",await product.nth(2).textContent())    
console.log("text content of last product",await product.last().textContent())    

let productTitles:string[]=await product.allTextContents() //getting all the matched prodcuts into an array
for (let pt of productTitles)
{
    console.log(pt)
}

//also print all products titles in form of an array
console.log("all product titles",productTitles) */

//4. starts-with()
const buildprod:Locator = page.locator("//h2/a[starts-with(@href,'/build')]")
const count:number = await buildprod.count()
expect(count).toBeGreaterThan(0)
console.log("count is ",count)

//5. text()
const text:Locator = page.locator("//a[text()='Register']")
await expect(text).toBeVisible()

//6. last()
const lastitem:Locator = page.locator("//div[@class='column follow-us']//li[last()]")
await expect(lastitem).toBeVisible()
console.log("text ",await lastitem.textContent())

//7. position()
const position:Locator = page.locator("//div[@class='column follow-us']//li[position()=3]")
await expect(position).toBeVisible()
console.log("text ", await position.textContent())

await page.waitForTimeout(3000)
})