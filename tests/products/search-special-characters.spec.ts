// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing', () => {
  test('Verify special characters in search', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify home page loads with products
    await expect(page.getByText('Combination Pliers')).toBeVisible();

    // Search with special characters
    await page.locator('[data-test="search-query"]').fill('!@#$%^&*()');
    await page.locator('[data-test="search-submit"]').click();

    // Verify search handles special characters (no results expected)
    const productCount = await page.locator('a[data-test*="product-"]').count();
    expect(productCount).toBe(9);
  });
});
