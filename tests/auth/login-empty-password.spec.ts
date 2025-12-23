// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify login with empty password field', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Fill email and leave password empty
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');

    // Click login button
    await page.locator('[data-test="login-submit"]').click();

    // Verify password validation error is displayed
    await expect(page.getByText('Password is required')).toBeVisible();
  });
});
