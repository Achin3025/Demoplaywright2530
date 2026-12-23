import { test, expect } from '@playwright/test';

let newPage;

test.beforeEach('open new tab', async ({ page, context }) => {
  await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');

  [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('#newTabBtn').click(),
  ]);

  await newPage.waitForLoadState();
  await expect(newPage).toHaveTitle('AlertsDemo - H Y R Tutorials');
});

test('dialog', async () => {
  newPage.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('alert');
    await dialog.accept();
  });
  await newPage.locator('#alertBox').click();
});

test('confirm', async () => {
  newPage.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    await dialog.accept();
  });
  await newPage.locator('#confirmBox').click();
});

  test('prompt', async() =>{
    newPage.once('dialog',async(dialog)=>{
    await dialog.accept('hello playwright');
    });
    await newPage.locator('#promptBox').click();
});

  test('close tab', async () => {
    await newPage.close();
    expect(newPage.isClosed()).toBe(true);
});