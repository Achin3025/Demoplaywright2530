import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://docs.oracle.com/javase/8/docs/api/');
await page.waitForTimeout(3000);
const elemt= page.frameLocator('[name="classFrame"]').locator('//a[text()="compact1"]');
await elemt.click();
await page.waitForTimeout(3000);

});