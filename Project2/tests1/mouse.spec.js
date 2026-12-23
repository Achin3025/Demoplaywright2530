import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{
await page.goto('https://www.amazon.in/');
await page.reload();
await page.waitForTimeout(3000);
await page.hover('//div[@class="nav-line-1-container"]//span');
await page.waitForTimeout(5000);
await page.click('//a[@id="nav_prefetch_yourorders"]//span[text()="Your Orders"]');
await page.waitForTimeout(5000);

});