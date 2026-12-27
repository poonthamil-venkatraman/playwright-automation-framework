import { test, expect } from '@playwright/test';

test('Launch app login page test', async ({ page }) => {

    await page.goto('/')
    await expect(page).toHaveTitle(/Automation Exercise/);
})