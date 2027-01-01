import { test, expect, Locator } from "@playwright/test"

test('soretd dd', async ({ page }) => {

    // 1. Navigate to the application URL
    await page.goto('https://bstackdemo.com/#');

    // 2. Select the Lowest to highest sorting option
    await page.locator("div[class='sort'] select")
        .selectOption('Lowest to highest');

    // 3. Locate product name and price elements
    const productname: Locator = page.locator('p.shelf-item__title');
    const productprices: Locator = page.locator('div.val');

    // 4. Verify that exactly 25 product names and prices are available
    await expect(productname).toHaveCount(25);
    await expect(productprices).toHaveCount(25);

    // 5. Capture all product names and prices into separate arrays
    const allproductnames: string[] = await productname.allTextContents();
    const allproductprices: string[] = await productprices.allTextContents();

    // 6. Compare the total number of product names and prices
    expect(allproductnames.length).toBe(allproductprices.length);

    // 7. Print the total count of product names and prices
    console.log("Product Names Count:", allproductnames.length);
    console.log("Product Prices Count:", allproductprices.length);

    // 8. Print all product names and prices
    console.log("Product Names:", allproductnames);
    console.log("Product Prices:", allproductprices);

    // 9. Print each product name along with its corresponding price
    allproductnames.forEach((name, index) => {
        console.log(`Product Name: ${name} | Product Price: ${allproductprices[index]}`);
    });

    // 10. Access the first product name and first product price
    const lowestProductName: string = allproductnames[0];
    const lowestProductPrice: string = allproductprices[0];

    // 11. Print the lowest-priced product name and price
    console.log(`Highest Priced Product: ${lowestProductName} | Price: ${lowestProductPrice}`);

    // 12. Access the last product name and last product price
    const highestProductName: string = allproductnames[allproductnames.length - 1];
    const highestProductPrice: string = allproductprices[allproductprices.length - 1];

    // 13. Print the highest-priced product name and price
    console.log(`Highest Priced Product: ${highestProductName} | Price: ${highestProductPrice}`);

});