import{test, expect} from '@playwright/test';
test('test', async ({page, context}) => {
await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');
await page.waitForTimeout(3000);

const [page2]=await Promise.all([
    context.waitForEvent('page'),
    page.locator('#newTabBtn').click()
]);

await page2.waitForLoadState();
const titlee=await page2.title();
console.log('page title'+titlee);
await expect(page2).toHaveTitle('AlertsDemo - H Y R Tutorials');


page.on('dialog', dialog => console.log(dialog.message()))
await page2.locator('#alertBox').click();

});