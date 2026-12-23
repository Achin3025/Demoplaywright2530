import{test, expect} from '@playwright/test';
test('test2', async ({ page }) => {

await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);
await page.locator('//input[@id="twotabsearchtextbox"]').fill('t-shirt');
await page.waitForTimeout(3000);
await page.keyboard.press('Enter');
await page.waitForTimeout(3000);
//const product=await page.locator('//h2[@class="a-size-base-plus a-spacing-none a-color-base a-text-normal"]/../../../..//img');
//const allproduct=await product.allInnerTexts();
//await console.log(allproduct.count());
const alltshirts=await page.locator('//h2[@class="a-size-base-plus a-spacing-none a-color-base a-text-normal"]//span').allInnerTexts();
await console.log(alltshirts);
await console.log(alltshirts.length[alltshirts.length - 1]);
});