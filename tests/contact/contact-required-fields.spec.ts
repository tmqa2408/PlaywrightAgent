// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test('Verify contact form required fields', async ({ page }) => {
    // Navigate to contact page
    await page.goto('/contact');

    // Verify contact page loads
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

    // Try to submit form without filling required fields
    await page.getByRole('button', { name: 'Send' }).click();

    // Verify required field validation errors are displayed
    await expect(page.getByText('First name is required')).toBeVisible();
    await expect(page.getByText('Last name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
  });
});
