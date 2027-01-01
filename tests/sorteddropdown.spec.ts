import {test,expect,Locator} from "@playwright/test"

test('soretd dd',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    //const dropdownoptions : Locator =  page.locator('#animals>option');
    const dropdownoptions : Locator =  page.locator('#colors>option');

    const optionstext:string[] = (await dropdownoptions.allTextContents()).map(text=>text.trim());

    const originaltext:string[] = [...optionstext];
    const sortedtext:string[] = [...optionstext].sort();

    console.log(originaltext);
    console.log(sortedtext);

    expect(originaltext).toEqual(sortedtext);


})