import{test, expect} from '@playwright/test';
import { truncate } from 'node:fs';
test('test', async ({ page }) => {

await page.goto('https://www.demoblaze.com/');
await page.waitForTimeout(3000);
await page.screenshot({path:'Screenshots/screenshot3.png' ,fullPage:true});
});