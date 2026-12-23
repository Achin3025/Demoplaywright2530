import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);
const images=await page.locator('(//div[@class="a-section experimental-header-title-font"]/../../../../../..//img)[5]');
await images.screenshot({path:'Screenshots/screenshot1.png'});
});