import { type Page, expect } from '@playwright/test';

export type Role = 'Citizen' | 'Clerk';

/** Reads a setting from .env and fails with a clear message when it is missing. */
function setting(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Copy .env.example to .env (see README.md, Setup).`);
  }
  return value;
}

export function credentialsOf(role: Role): { email: string; password: string } {
  const email = role === 'Citizen' ? setting('CITIZEN_EMAIL') : setting('CLERK_EMAIL');
  return { email, password: setting('DEMO_PASSWORD') };
}

/** Logs in through the login page and waits until the app header is shown. */
export async function loginAs(page: Page, role: Role): Promise<void> {
  const { email, password } = credentialsOf(role);

  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  // exact: the demo-account buttons are named "Prefill login form with ..."
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page.getByRole('banner')).toBeVisible();
}
