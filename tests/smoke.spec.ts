import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

// These two tests already pass. Run them first: if they fail, your setup is not ready (see README.md).

test('login page loads', async ({ page }) => {
  await page.goto('/login');

  await expect(page).toHaveTitle('City Services Portal');
  await expect(page.getByRole('heading', { name: 'City Services Login' })).toBeVisible();
});

test('citizen can log in', async ({ page }) => {
  await loginAs(page, 'Citizen');

  await expect(page).toHaveURL('/dashboard');
});
