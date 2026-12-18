import { test, expect } from '@playwright/test';
import { loginAs, credentialsOf } from '../helpers/auth';
import { uniqueTitle, submitRequest } from '../helpers/requests';

// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
  test('shows an error for a wrong password and stays on the login page', async ({ page }) => {
    // Arrange
    await page.goto('/login');
    const { email } = credentialsOf('Citizen');
    const wrongPassword = 'WrongPassword123';

    // Act
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill(wrongPassword);

    await page.getByRole('button', { name: 'Login', exact: true }).click();

    // Assert
    const loginError = page.getByRole('alert').filter({ hasText: 'Invalid email or password' });
    await expect(loginError).toBeVisible();
    await expect(loginError).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/login$/);
  });
});

// Negative test case to verify that the citizen cannot proceed when the request title is shorter than 5 characters
test.describe('New request wizard', () => {
  test('keeps the citizen on step 1 when the title is too short', async ({ page }) => {
    // Arrange - Login and open New Request
    await loginAs(page, 'Citizen');
    await page.getByRole('link', { name: 'New Request', exact: true }).click();

    // Arrange - Test data
    const title = 'Road';
    const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
    const category = 'Roads & Infrastructure';
    const priority = 'Low';

    // Act - Complete Step 1 with an invalid title
    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: category }).click();
    await page.getByRole('radio', { name: priority }).check();

    // Assert - Title contains the invalid value
    await expect(page.getByRole('textbox', { name: 'Request Title' })).toHaveValue(title);

    // Act - Attempt to proceed with a short title
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - User remains on Step 1
    await expect(page.getByRole('heading', { name: 'Step 1 of 5: Basic Information' })).toBeVisible();

    // Assert - Title validation message is displayed
    await expect(page.getByText('Title must be at least 5 characters', { exact: true })).toBeVisible();

    // Assert - Only one validation error remains
    await expect(page.getByText('1 error(s) remaining', { exact: false })).toBeVisible();
  });
});

test.describe('My Requests', () => {
  test('shows a newly submitted request as Submitted', async ({ page }) => {

    // Arrange - Test data
    const title = uniqueTitle('Broken street light');
    const expectedStatus = 'Submitted';

    // Arrange - Login and submit a new request
    await loginAs(page, 'Citizen');
    await submitRequest(page, title);

    // Act - Search for the newly submitted request
    await page.getByPlaceholder('Search requests', { exact: true }).fill(title);

    // Locate all data rows
    // The current application exposes data cells as "cell",
    // not "gridcell" as described in SCENARIO.md.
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

  test('opens the details of a request from the list', async ({ page }) => {

    // Arrange - Test data
    const title = uniqueTitle('Broken street light');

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

    // Assert - Verify the request title in the list
    await expect(rows.getByRole('cell', { name: title, exact: true })).toBeVisible();

    // Act - Open the request details
    await rows.getByRole('button', { name: 'View Details', exact: true }).click();

    // Assert - Verify navigation to the details page
    await expect(page).toHaveURL(/\/request\/[^/]+$/);

    // Assert - Verify the details page is displayed
    await expect(page.getByText('Request Details', { exact: true })).toBeVisible();

    // Assert - Verify the request title
    await expect(page.getByText(title, { exact: true })).toBeVisible();
  });
});

