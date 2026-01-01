const {test, expect}=require('@playwright/test')

test('Test', async({page})=>{
  await  page.goto('https://testautomationpractice.blogspot.com/')
  await page.locator("#country").selectOption({label:'India'})
  await page.locator('#country',['Blue','Red','Yellow'])

  await page.waitForTimeout(9000);
})
