import { test, expect, Locator } from "@playwright/test"

test('hidden bootstrap dropdown', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator("input[placeholder='Username']").fill("Admin")
    await page.locator("input[placeholder='Password']").fill("admin123");
    await page.locator("button[type='submit']").click();

    await page.getByText('PIM').click();

    //click on jo title dropdown
    await page.locator('form i').nth(2).click();

    //capture all the options
    const options: Locator = page.locator("div[role=listbox] span");
    await page.waitForTimeout(2000);

    //count and print the options count
    const count: number = await options.count();
    console.log("number of options: ", count);

    //print the options
    console.log('printing all the options')
    for (let i = 0; i < count; i++) {
        console.log(await options.nth(i).innerText());
        //console.log(await options.nth(i).textContent());
    }

    //select a particular option
    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).innerText();
        if (text === 'Chief Executive Officer') {
            options.nth(i).click();
            break;
        }
    }
    await page.waitForTimeout(3000);

})
