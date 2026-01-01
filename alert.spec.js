const {test, expect}=require('@playwright/test')

test('Test', async({page})=>{
  await  page.goto('https://testautomationpractice.blogspot.com/')
  page.on('dailog', async dailog=>{
  expect(dailog.type()).toContain('alert')
  expect(dailog.message()).toContain('I am an alert box!')
  await dailog.accept();

})

await page.click('#alertBtn');
await page.waitForTimeout(6000)

})