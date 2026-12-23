import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{

await page.goto('https://www.cleartrip.com/', {
    waituntil: 'domcontentloaded'
});
await page.locator('//*[name()="path" and contains(@d,"M18 6L12 1")]').click(); 
await page.waitForTimeout(3000); 
await page.locator('//input[@placeholder="Where from?"]').fill('New York');
//await page.waitForTimeout(3000); 
await page.keyboard.press('Tab');
//await page.waitForTimeout(3000); 
await page.keyboard.type('pune')
//await page.waitForTimeout(3000); 
await page.keyboard.press('Enter');
await page.waitForTimeout(3000);    
});