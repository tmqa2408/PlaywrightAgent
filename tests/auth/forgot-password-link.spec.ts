// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify forgot password link on login page', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Verify forgot password link is visible
    await expect(page.getByRole('link', { name: 'Forgot your Password?' })).toBeVisible();

    // Click forgot password link
    await page.getByRole('link', { name: 'Forgot your Password?' }).click();

    // Verify page navigation or functionality
    await expect(page).toHaveURL(/.*password/);
  });
});
