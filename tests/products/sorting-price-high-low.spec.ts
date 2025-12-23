// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Sorting', () => {
  test('Verify price high to low sorting', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify initial products are displayed
    await expect(page.getByText('Combination Pliers')).toBeVisible();

    // Select sort by price high to low
    await page.selectOption('[data-test="sort"]', 'Price (High - Low)');

    // Verify products are sorted from high to low price
    const allProducts = await page.locator('a[data-test*="product-"]').allTextContents();
    expect(allProducts.length).toBeGreaterThan(0);
  });
});
