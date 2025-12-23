// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify register account link on login page', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Verify register link is visible
    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();

    // Click register link
    await page.getByRole('link', { name: 'Register' }).click();

    // Verify navigation to registration page
    await expect(page.getByRole('heading', { name: 'Customer registration' })).toBeVisible();
  });
});
