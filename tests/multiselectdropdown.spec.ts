import {test,expect,Locator} from "@playwright/test"

test ('multi select',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //select multiple option from the dropdown
    //await page.locator('#colors').selectOption(['Red','Blue','Green']);//using visible text
    //await page.locator('#colors').selectOption(['red','blue','green']);//using value
    //await page.locator('#colors').selectOption([{label:'Red'},{label:'Green'}]);//using label
    //await page.locator('#colors').selectOption([{index:0},{index:2}]);//using index

    //check number of dropdown options
    const dropdowns:Locator = page.locator('#colors>option');
    await expect(dropdowns).toHaveCount(7);

    //check an option is present in dropdown
    const optionstext : string[] = (await dropdowns.allTextContents()).map(text=>text.trim());    
    console.log(optionstext);
    expect(optionstext).toContain('Red');
    
    //printing options from the dropdown in the from of text
    for(const option of optionstext)
    {
        console.log(option);
    }

    await page.waitForTimeout(3000);

})