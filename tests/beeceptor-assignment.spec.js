const { test, expect } = require('@playwright/test');

test.use({
  storageState: 'auth.json'
});

test('Open Beeceptor dashboard', async ({ page }) => {
  await page.goto('https://app.beeceptor.com');

  await page.waitForLoadState('networkidle');

  console.log('Logged in successfully');

  await page.screenshot({ path: 'dashboard.png' });
});