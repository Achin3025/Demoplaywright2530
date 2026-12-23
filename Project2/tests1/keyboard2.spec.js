import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{

await page.goto('https://www.flipkart.com/');
   await page.waitForTimeout(3000);
   await page.locator('//form[@class="lilxh_ header-form-search"]//input[@placeholder="Search for Products, Brands and More"]').fill('shoes');
   await page.waitForTimeout(3000);
   await page.keyboard.press('Enter');
   await page.waitForTimeout(3000);
   await page.keyboard.press('Control+A');
   await page.waitForTimeout(3000);



    

});