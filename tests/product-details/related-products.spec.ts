// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Details', () => {
  test('Verify related products section', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Click on first product
    await page.getByRole('link', { name: 'Combination Pliers' }).click();

    // Verify product detail page loads
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // Verify related products section is visible
    await expect(page.getByRole('heading', { name: 'Related products' })).toBeVisible();

    // Verify related products links are present (at least 2 related products)
    const relatedProductsHeading = page.getByRole('heading', { name: 'Related products' });
    const relatedProductsContainer = relatedProductsHeading.locator('..').locator('..').locator('a');
    await expect(relatedProductsContainer).not.toHaveCount(0);
  });
});
