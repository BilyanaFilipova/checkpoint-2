import { type Page, test, expect } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  await page.getByRole('link', { name: 'New Request', exact: true }).click();
  await test.step('Step 1: Complete Basic Information', async () => {
    // Arrange - Test data
    // Step 1: Basic Information
    const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
    const category = 'Roads & Infrastructure';
    const priority = 'Low';

    // Act - Step 1: Basic Information
    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: category }).click();
    await page.getByRole('radio', { name: priority }).check();
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 2 is displayed
    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();
  });

  await test.step('Step 2: Complete Location Details', async () => {
    // Step 2: Location Details
    const streetAddress = '15 Vitosha Boulevard';
    const city = 'Sofia';
    const postalCode = '1000';
    const locationDescription = 'The broken street light is located near the pedestrian crossing.';

    // Act - Step 2: Location Details
    await page.getByRole('textbox', { name: 'Street Address', exact: true }).fill(streetAddress);
    await page.getByRole('textbox', { name: 'City', exact: true }).fill(city);
    await page.getByRole('textbox', { name: 'Postal Code', exact: true }).fill(postalCode);
    await page.getByRole('textbox', { name: 'Location Description', exact: true }).fill(locationDescription);
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 3 is displayed
    await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' })).toBeVisible();
  });

  await test.step('Step 3: Complete Contact Information', async () => {
    // Step 3: Contact Information
    const email = 'automation@example.com';
    const phone = '0888123456';


    // Act - Step 3: Contact Information
    await page.getByRole('textbox', { name: 'Email', exact: true }).fill(email);
    await page.getByRole('textbox', { name: 'Phone', exact: true }).fill(phone);
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 4 is displayed
    await expect(page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' })).toBeVisible();
  });

  await test.step('Step 4: Complete Additional Details', async () => {
    // Step 4: Additional Details
    const termsCheckbox = page.getByRole('checkbox', { name: 'I agree to the terms and conditions' });

    await termsCheckbox.check();
    await expect(termsCheckbox).toBeChecked();
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 5 is displayed
    await expect(page.getByRole('heading', { name: 'Review Your Request' })).toBeVisible();
  });

  await test.step('Step 5: Submit Request', async () => {
    // Act - Submit Request
    await page.getByRole('button', { name: 'Submit Request', exact: true }).click();

    // Assert - Success confirmation
    // Two success alerts contain identical text.
    // Use a test ID to uniquely identify the form success message.
    const successMessage = page.getByTestId('cs-form-submit-success');

    await expect(successMessage).toBeVisible();
    await expect(successMessage).toHaveText('Your service request has been submitted successfully! Redirecting...');

    // Assert - Redirect to My Requests
    await expect(page).toHaveURL(/\/citizen\/requests\/?$/);
  });
}
