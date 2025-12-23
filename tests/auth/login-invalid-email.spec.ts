// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify login with invalid email', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Enter invalid email format
    await page.locator('[data-test="email"]').fill('invalidemail');

    // Enter password
    await page.locator('[data-test="password"]').fill('password123');

    // Click login button
    await page.locator('[data-test="login-submit"]').click();

    // Verify email format validation error is displayed
    await expect(page.getByText('Email format is invalid')).toBeVisible();
  });
});
