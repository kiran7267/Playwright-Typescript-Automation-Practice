/*
absolute css selecotr
relatice css selecotr

tag with id                  tag#id
tag with class               tag.class
tag with any other attribute tag[attribute=value] or [attribute=value]
tag with class and attribute tag.class[attribute=value] or .class[attribute=value]

page.locator(css/xpath)
*/

import {test, expect, Locator} from "@playwright/test"

test("verify css locators",async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

//tag#id
//const searchbox:Locator = page.locator("input#small-searchterms");
//await searchbox.fill("t-shirts");

// await expect(page.locator("input#small-searchterms")).toBeVisible();
// await page.locator("input#small-searchterms").fill("t-shirts")
// await page.waitForTimeout(3000);

//tag.class
// await expect(page.locator("input.search-box-text.ui-autocomplete-input")).toBeVisible();
// await page.locator("input.search-box-text.ui-autocomplete-input").fill("shirts");
// await page.waitForTimeout(3000);

//tag[attribute=value]
// await expect(page.locator("input[name=q]")).toBeVisible();
// await page.locator("input[name=q]").fill("shirts");
// await page.waitForTimeout(3000);

//tag.class[attribute=value]
// await expect(page.locator("input.search-box-text[name=q]")).toBeVisible();
// await page.locator("input[name=q]").fill("shirts");
// await page.waitForTimeout(3000);

//absolute css selector
//https://testpages.eviltester.com/pages/basics/basic-web-page/
//page.locator("html>body>div>div>div>main>div>div>p[css="1"]")

//relative css selecotr
//p[css="1"]


})
