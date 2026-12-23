import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://docs.oracle.com/javase/8/docs/api/');
await page.waitForTimeout(3000);
const frame= page.frame({url: "https://docs.oracle.com/javase/8/docs/api/allclasses-frame.html"}).locator('//a[text()="AbstractAction"]').click();
//await frame.click('//a[text()="AbstractAction"]');
await page.waitForTimeout(5000);

});