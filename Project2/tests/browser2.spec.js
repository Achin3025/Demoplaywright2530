import{test, expect, chromium } from '@playwright/test';
test('test', async () => {
const browser=await chromium.launch();
const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');
await page.waitForTimeout(3000);

const [page2] = await Promise.all([

context.waitForEvent('page'),
page.locator('//button[@id="newTabBtn"]').click()
]);


const title =await page2.title();
console.log('page title' +title);
console.log('page2 title' +await page2.title());
await page.waitForTimeout(3000);
});