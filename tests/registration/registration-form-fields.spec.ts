// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Registration', () => {
  test('Verify registration form password requirements', async ({ page }) => {
    // Navigate to registration page
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // Verify registration page loads
    await expect(page.getByRole('heading', { name: 'Customer registration' })).toBeVisible();

    // Verify password requirements text is displayed
    await expect(page.getByText('Your password must:')).toBeVisible();

    // Verify registration form fields
    await expect(page.getByRole('textbox', { name: 'First name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();
  });
});
