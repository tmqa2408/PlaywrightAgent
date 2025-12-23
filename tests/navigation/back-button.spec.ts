// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('Verify back button functionality on product detail', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify initial products are displayed
    await expect(page.getByText('Combination Pliers')).toBeVisible();

    // Click on a product
    await page.getByRole('link', { name: 'Combination Pliers' }).click();

    // Verify product detail page loads
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // Click back button (browser back)
    await page.goBack();

    // Verify we're back on home page
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/');
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });
});
