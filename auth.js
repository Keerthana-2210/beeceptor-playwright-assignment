const { test, expect } = require('@playwright/test');

test.use({
  storageState: 'auth.json'
});

test('Beeceptor HTTP Callout Workflow', async ({ page }) => {
  await page.goto('https://app.beeceptor.com/endpoints', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Current URL:', page.url());

  await page.screenshot({ path: 'current-page.png' });

  await page.waitForTimeout(5000);
});