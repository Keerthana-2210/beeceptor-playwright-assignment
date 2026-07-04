const { test, expect } = require('@playwright/test');

test.use({
  storageState: 'auth.json'
});

test('Beeceptor HTTP Callout Workflow', async ({ page }) => {

  // Open Beeceptor endpoints page
  await page.goto('https://app.beeceptor.com/endpoints');

  // Wait until page is fully loaded
  await page.waitForLoadState('networkidle');

  console.log('Endpoints page opened successfully');

  // Pause execution so browser stays open and you can record actions
  await page.pause();

});