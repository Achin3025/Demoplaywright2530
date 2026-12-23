import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://docs.oracle.com/javase/8/docs/api/');
await page.waitForTimeout(3000);
const frame= page.frame({url: "https://docs.oracle.com/javase/8/docs/api/overview-summary.html"});
await frame.click('//a[normalize-space()="compact1"]');
await page.waitForTimeout(5000);

});