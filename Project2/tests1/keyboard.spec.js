import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{
await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);    
await page.locator('[id="twotabsearchtextbox"]').fill('shoes');
await page.keyboard.press('Enter');
await page.waitForTimeout(3000);    
});