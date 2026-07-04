const { test, expect } = require('@playwright/test');

test.use({
  storageState: 'auth.json'
});

test('Beeceptor HTTP Callout End-to-End Workflow', async ({ page, request }) => {

  // Open Beeceptor endpoint dashboard
  await page.goto(
    'https://app.beeceptor.com/console/keerthana-playwright-test'
  );

  // Verify endpoint page loaded
  await expect(page.locator('body')).toContainText(
    'keerthana-playwright-test'
  );

  // Open Mock Rules
  await page.locator('a').filter({ hasText: 'Mock Rules (3)' }).click();

  // Edit existing rule
  await page.locator('#btd66npytbu')
    .getByRole('button', { name: 'Edit rule' })
    .click();

  // Save rule configuration
  await page.getByRole('button', { name: 'Save' }).click();

  // Trigger the endpoint
  const response = await request.get(
    'https://keerthana-playwright-test.free.beeceptor.com'
  );

  // Verify HTTP Callout executed successfully
  expect(response.ok()).toBeTruthy();

  const body = await response.text();

  expect(body).toContain('headers');
  expect(body).toContain('origin');
  expect(body).toContain('url');
  expect(body).toContain('httpbin.org');

  console.log('HTTP Callout executed successfully');
});