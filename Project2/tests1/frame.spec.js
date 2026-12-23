import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');
await page.waitForTimeout(3000);
const frame= page.frame('SingleFrame');
await frame.fill('(//input[@type="text"])[1]', 'achin');
await page.waitForTimeout(3000);

});