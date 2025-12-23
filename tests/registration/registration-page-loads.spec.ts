// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('User Registration', () => {
  test('Verify registration page loads', async ({ page }) => {
    // Navigate to Home Pageauth/register
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // Verify page title contains 'Register' or 'Customer registration'
    await expect(page.getByRole('heading', { name: 'Customer registration' })).toBeVisible();

    // Verify form displays all required fields
    // Verify fields include: First name, Last name, Date of Birth
    await expect(page.getByRole('textbox', { name: 'First name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Date of Birth *' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Street' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Postal code' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'City' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'State' })).toBeVisible();

    // Verify password requirements list displays
    await expect(page.getByText('Your password must:')).toBeVisible();

    // Verify 'Register' button is present
    await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();
  });
});
