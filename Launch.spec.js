import { test, expect } from '@playwright/test'

test('Test',async({page})=>{
    await page.goto('https://www.demoblaze.com/')
})

