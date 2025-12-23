// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation and Home Page', () => {
  test('Verify home page loads successfully', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify main logo is visible and clickable
    await expect(page.getByRole('link', { name: 'Practice Software Testing - Toolshop' })).toBeVisible();

    // Verify main navigation menu is present with Home, Categories, Contact, and Sign in options
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Categories' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  });
});
