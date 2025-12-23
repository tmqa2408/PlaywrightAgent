// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Verify login with incorrect password', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Verify login page loads
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Enter valid email but incorrect password
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
    await page.locator('[data-test="password"]').fill('wrongpassword');

    // Click login button
    await page.locator('[data-test="login-submit"]').click();

    // Verify error message is displayed
    await expect(page.getByText(/incorrect|invalid|failed/i)).toBeVisible();
  });
});
