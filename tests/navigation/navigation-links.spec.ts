// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation and Home Page', () => {
  test('Verify all navigation links work', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Click on Home link in navigation
    await page.getByRole('link', { name: 'Home' }).click();

    // Verify you remain on home page
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/');

    // Click on Contact link in navigation
    await page.getByRole('link', { name: 'Contact' }).click();

    // Verify Contact page loads
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

    // Click on Logo to return to home
    await page.getByRole('link', { name: 'Practice Software Testing - Toolshop' }).click();

    // Verify home page loads
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/');
  });
});
