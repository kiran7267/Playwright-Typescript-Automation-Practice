import { test, expect, Locator } from "@playwright/test"

test('soretd dd', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    const dropdownoptions: Locator = page.locator('#animals>option');//not have duplicate
    //const dropdownoptions : Locator =  page.locator('#colors>option');//have duplicates

    const optionstext: string[] = (await dropdownoptions.allTextContents()).map(text => text.trim());

    const myset = new Set<string>(); //set duplicates not allowed
    const duplicates: string[] = []; //array duplicates allowed

    for (const text of optionstext) {
        if (myset.has(text)) {
            duplicates.push(text);
        }
        else {
            myset.add(text);
        }
    }

    console.log("duplicates are ", duplicates);

    expect(duplicates.length).toBe(0);

})