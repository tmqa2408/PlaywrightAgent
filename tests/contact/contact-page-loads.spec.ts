// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test('Verify contact page loads', async ({ page }) => {
    // Navigate to Home Pagecontact
    await page.goto('/contact');

    // Verify 'Contact' heading displays
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

    // Verify form contains: First name field
    await expect(page.getByRole('textbox', { name: 'First name' })).toBeVisible();

    // Verify form contains: Last name field
    await expect(page.getByRole('textbox', { name: 'Last name' })).toBeVisible();

    // Verify form contains: Email address field
    await expect(page.getByRole('textbox', { name: 'Email address' })).toBeVisible();

    // Verify form contains: Subject dropdown
    await expect(page.getByRole('combobox', { name: 'Subject' })).toBeVisible();

    // Verify Send button is visible
    await expect(page.getByRole('button', { name: 'Send' })).toBeVisible();
  });
});
