import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);
const images=await page.locator('//span[text()="Latest TVs from your favourite brands | Amazon Exclusive"]/../../../../../..//img').count();
await console.log(images);
});