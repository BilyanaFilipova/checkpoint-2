import { test, expect } from '@playwright/test';
import { loginAs } from '../helpers/auth';
import { uniqueTitle, submitRequest } from '../helpers/requests';

// BROKEN TEST 2
// Sometimes it passes, sometimes it does not. Run the second test on its own:
//   npx playwright test tests/broken/my-requests.spec.ts -g "Submitted"
// Find the root cause, fix it properly and explain it in FIXES.md.

test('citizen submits a broken street light request', async ({ page }) => {
  // Arrange - Generate unique test data
  const title = uniqueTitle('Broken street light');

  // Arrange - Login as Citizen
  await loginAs(page, 'Citizen');

  // Act and Assert - Submit a new request and verify success
  await submitRequest(page, title);
});

test('the new request shows up in My Requests as Submitted', async ({ page }) => {
  // Arrange - Generate unique test data
  const title = uniqueTitle('Broken street light');
  const expectedStatus = 'Submitted';

  // Arrange - Login and submit a new request
  await loginAs(page, 'Citizen');
  await submitRequest(page, title);

  // Act - Search for the newly submitted request
  await page.getByPlaceholder('Search requests', { exact: true }).fill(title);

  // Locate all data rows
  const rows = page.getByRole('row').filter({
    has: page.getByRole('cell')
  });

  // Assert - Exactly one request is displayed
  await expect(rows).toHaveCount(1);

  // Assert - Verify the request title
  await expect(rows.getByRole('cell', { name: title, exact: true })).toBeVisible();

  // Assert - Verify the request status
  await expect(rows.getByRole('cell', { name: expectedStatus, exact: true })).toBeVisible();
});
