import { test, expect } from '@playwright/test';

test('frames', async ({ page }) => {
 
  await page.goto('https://ui.vision/demo/webtest/frames/');

 
  const allframes=await page.frames()
  console.log("Number of frames:",allframes.length)
const frame1  = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
await frame1.fill("[name='mytext1']", 'Sahil Bagde')
await page.waitForTimeout(5000)
});
