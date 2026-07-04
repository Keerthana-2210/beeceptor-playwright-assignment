const { test, expect } = require('@playwright/test');

test('Open Beeceptor website', async ({ page }) => {
  // Open Beeceptor homepage
  await page.goto('https://beeceptor.com');

  // Verify the page title contains "Mock APIs"
  await expect(page).toHaveTitle(/Mock APIs/);

  // Verify the "Create Mock Server" button is visible
  await expect(
    page.getByRole('button', { name: 'Create Mock Server' })
  ).toBeVisible();
});