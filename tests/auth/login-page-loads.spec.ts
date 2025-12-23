// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('User Authentication', () => {
  test('Verify login page loads', async ({ page }) => {
    // Navigate to Home Pageauth/login
    await page.goto('/auth/login');

    // Verify login heading
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // Verify 'Sign in with Google' button displays
    await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible();

    // Verify email address textbox is present
    await expect(page.getByRole('textbox', { name: 'Email address *' })).toBeVisible();

    // Verify password textbox is present
    await expect(page.getByRole('textbox', { name: 'Password *' })).toBeVisible();

    // Verify 'Login' button is present
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // Verify 'Register your account' link is present
    await expect(page.getByRole('link', { name: 'Register your account' })).toBeVisible();

    // Verify 'Forgot your Password?' link is present
    await expect(page.getByRole('link', { name: 'Forgot your Password?' })).toBeVisible();
  });
});
