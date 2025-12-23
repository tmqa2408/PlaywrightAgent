// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify login with empty email field', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Leave email empty and fill password
    await page.locator('[data-test="password"]').fill('password123');

    // Click login button
    await page.locator('[data-test="login-submit"]').click();

    // Verify email validation error is displayed
    await expect(page.getByText('Email is required')).toBeVisible();
  });
});
