import{test, expect} from '@playwright/test';
import { truncate } from 'node:fs';
test('test', async ({ page }) => {
await page.goto('https://www.cleartrip.com/', {
    waitUntil: 'domcontentloaded'
 });
 const mobile=await page.locator('//input[@id="mobile"]');
 await mobile.fill('2530');
await page.waitForTimeout(3000);
await mobile.clear();
await page.waitForTimeout(3000);
await mobile.fill('3025')
await page.waitForTimeout(3000);
await page.locator('//div[@class="pb-1 px-1 flex flex-middle nmx-1"]/*').click();
await page.waitForTimeout(3000);
});