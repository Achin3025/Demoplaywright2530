import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{
await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);
await page.click('//div[@class="nav-line-1-container"]//span', {button: 'right'});
await page.waitForTimeout(3000);
//await page.dbclick('locator'); for double click action
});