import{test, expect} from '@playwright/test';

let page;

test.beforeEach(async ({browser}) => {
  page = await browser.newPage();
  await page.goto('https://www.demoblaze.com/');
    await page.locator('[id="login2"]').click();
    await page.locator('[id="loginusername"]').fill('amit');
    await page.locator('[id="loginpassword"]').fill('amit');
   await page.locator('//button[text()="Log in"]').click();
    await page.waitForTimeout(3000);
});

test.afterEach(async() =>{
await page.locator('[id="logout2"]').click();
await page.waitForTimeout(3000);
});




test('laptop', async () => {
   
    await page.locator('(//div[@class="list-group"]//a)[3]').click();
    await page.waitForTimeout(3000);
   const names=await page.locator('//h4[@class="card-title"]//a').allTextContents();
   console.log(names);

});

test('phones', async() =>{

    await page.locator('(//div[@class="list-group"]//a)[2]').click();
    await page.waitForTimeout(3000);
    const phones=await page.locator('//h4[@class="card-title"]//a').allTextContents();
    console.log(phones);
});





