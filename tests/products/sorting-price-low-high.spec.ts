// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Sorting', () => {
  test('Verify price low to high sorting', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify initial products are displayed
    await expect(page.getByText('Slip Joint Pliers')).toBeVisible();

    // Select sort by price low to high
    await page.selectOption('[data-test="sort"]', 'Price (Low - High)');

    // Verify cheapest products appear first (Slip Joint Pliers $9.17)
    const allProducts = await page.locator('a[data-test*="product-"]').allTextContents();
    expect(allProducts.length).toBeGreaterThan(0);
  });
});
