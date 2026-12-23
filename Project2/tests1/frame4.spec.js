import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://docs.oracle.com/javase/8/docs/api/');
await page.waitForTimeout(3000);
const allframes= page.frames();
await console.log(allframes.length);
for (const itr of allframes) {
   // await console.log(itr.name());
    await console.log(itr.url());
}
await page.waitForTimeout(3000);
});