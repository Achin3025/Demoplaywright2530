import{test, expect} from '@playwright/test';
import { truncate } from 'node:fs';
test('test', async ({ page }) => {

await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);
await page.screenshot({path:'Screenshots/screenshot5.png' , fullPage:true});
});