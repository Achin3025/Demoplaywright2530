import{test, expect} from '@playwright/test';
test('test', async ({ page }) => {

await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
await page.waitForTimeout(3000);
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
  });
await page.locator('//a[@id="alert"]').click();
await page.waitForTimeout(3000);

});