// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Registration', () => {
  test('Verify registration required fields validation', async ({ page }) => {
    // Navigate to registration page
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // Verify registration page loads
    await expect(page.getByRole('heading', { name: 'Customer registration' })).toBeVisible();

    // Try to submit form without filling required fields
    await page.getByRole('button', { name: 'Register' }).click();

    // Verify first name field is required
    //await expect(page.locator('[data-test="first-name"]')).toBeFocused();
    await expect(page.locator('[data-test="first-name"]')).toHaveClass(/is-invalid/);

  });
});
