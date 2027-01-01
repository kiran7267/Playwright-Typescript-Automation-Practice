import {test,expect,Locator} from "@playwright/test"

    //text box
test('Text Input Actions', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    
    const textbox: Locator = page.locator('#name');
    await expect(textbox).toBeVisible();
    await expect(textbox).toBeEnabled();

    const maxlength: string | null = await textbox.getAttribute("maxlength");//returns the value of maxlength attribute of the element
    expect(maxlength).toBe('15');

    await textbox.fill("hello");
    const entervalue: string = await textbox.inputValue();
    console.log("input value is ",await textbox.inputValue()); //returns the inout value of the textbox
    expect (entervalue).toBe("hello");

    await page.waitForTimeout(3000);
})

    //radiobutton
test('Radio button actions', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const maleradio: Locator = page.locator('#male');
    
    await expect(maleradio).toBeVisible();
    await expect(maleradio).toBeEnabled();
    expect(await maleradio.isChecked()).toBe(false); 
    
    await maleradio.check();
    expect(await maleradio.isChecked()).toBe(true); 
    await expect(maleradio).toBeChecked();//preferable always
    await page.waitForTimeout(3000);

})

    //checkbox
test.only('checkbox actions', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const suncheckbox: Locator = page.getByLabel('Sunday');
    //await suncheckbox.check();
    //expect(suncheckbox).toBeChecked;

    //capture all checkboxes and assert
    const days :string[] = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const checkboxes:Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);

    //select all checkboxes and assert
    for(const checkbox of checkboxes)
    {
       await checkbox.check();
       await expect(checkbox).toBeChecked();
    }
    await page.waitForTimeout(3000);

    //select last 3 checkboxes
    for(const checkbox of checkboxes.slice(-3))
    {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.waitForTimeout(3000);

    //check checkboxes which are not checked
    //uncheck checkboxes which are checked
    for(const checkbox of checkboxes)
    {

        if(await checkbox.isChecked())
        {
            //only if checked
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        }
        else{
            //only if not checked
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        } 
    }
    await page.waitForTimeout(3000);

    //select random checkbox using index
    const indexes:number[] = [0,1,3];
    for(const i of indexes)
    {
        await checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();

    }
    await page.waitForTimeout(3000);

    //select checkbox based on value
    const weekname:string = "Friday";
    for(const label of days)
    {
        if(label.toLowerCase()===weekname.toLowerCase())
        {
            const checkbox = page.getByLabel(label);
            checkbox.check();
            await expect(checkbox).toBeChecked();
        }

    }
    await page.waitForTimeout(3000);
})