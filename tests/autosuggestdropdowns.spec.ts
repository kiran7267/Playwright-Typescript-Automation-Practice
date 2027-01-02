import { test, expect, Locator } from "@playwright/test"

test('autosuggest dropdown', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    await page.locator('input[role=searchbox]').fill("Smart");

    //get all suggested options > ctrl+shift+p on DOM type > emulate focused page
    //const options :Locator = page.locator('div[class="s-suggestion s-suggestion-ellipsis-direction"]'); //locator works
    const options: Locator = page.locator('div[class=s-suggestion-container]'); //locator works


    await expect(options.first()).toBeVisible();

    const count = await options.count();
    console.log("Number of suggestions: ", count);

    console.log(await options.nth(5).innerText());// get specific option based on index

    console.log('printing all the suggestions')
    for (let i = 0; i < count; i++) {
        console.log(await options.nth(i).innerText());//
        //console.log(await options.nth(i).textContent());//

    }
    await page.waitForTimeout(2000);

    //select a particular option
    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).innerText();
        if (text === 'smart wearables') {
            options.nth(i).click();
            break;
        }

    }
    await page.waitForTimeout(5000);





})