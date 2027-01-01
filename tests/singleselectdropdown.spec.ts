import {expect,test,Locator} from "@playwright/test"

test('single select dropdown' ,async({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //select option from the dropdown
    //const dropdown = page.locator('#country');
    //await dropdown.scrollIntoViewIfNeeded();
    //await dropdown.selectOption('India');//using visible text
    
    //await page.locator('#country').selectOption({value:'uk'});//using value attribute
    //await page.locator('#country').selectOption({label:'India'});//using label
    //await page.locator('#country').selectOption({index:2});//using index of the option
    
    //check number of dropdown options
    const dropdowns:Locator = page.locator('#country>option');
    await expect(dropdowns).toHaveCount(10);

    //check an option is present in dropdown
    const optionstext : string[] = (await dropdowns.allTextContents()).map(text=>text.trim());    
    console.log(optionstext);
    expect(optionstext).toContain('Japan');
    
    //printing options from the dropdown in the from of text
    for(const option of optionstext)
    {
        console.log(option);
    }

    
    await page.waitForTimeout(3000);

})