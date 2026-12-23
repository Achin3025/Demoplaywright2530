import{test, expect} from '@playwright/test';
import { truncate } from 'node:fs';
test('test', async ({ page }) => {

await page.goto('https://www.amazon.in');
await page.waitForTimeout(3000);
const foot=await page.locator('//div[@class="navFooterLine navFooterLogoLine"]//a');
await foot.scrollIntoViewIfNeeded();
await page.waitForTimeout(3000);
await foot.screenshot({path: 'Screenshot/screenshot5.png'});
});