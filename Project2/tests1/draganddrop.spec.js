import{test, expect}from '@playwright/test';
test('mouse', async({ page})=>{
await page.goto('https://www.qa-practice.com/elements/dragndrop/boxes');
await page.waitForTimeout(3000);
await page.dragAndDrop('//div[@id="rect-draggable"]','//div[@id="rect-droppable"]');
await page.waitForTimeout(3000);

});