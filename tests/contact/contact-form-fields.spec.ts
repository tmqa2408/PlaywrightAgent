// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test('Verify contact form field validation', async ({ page }) => {
    // Navigate to contact page
    await page.goto('/contact');

    // Verify contact page loads
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

    // Verify all contact form fields are present
    await expect(page.getByRole('textbox', { name: 'First name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email address' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Subject' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send' })).toBeVisible();
  });
});
