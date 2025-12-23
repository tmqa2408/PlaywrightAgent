// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Details and Actions', () => {
  test('Verify product detail page loads', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Click on the first product
    await page.locator('[data-test="product-name"]').first().click();

    // Verify product name displays as heading
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // Verify product price displays
    await expect(page.getByText('$14.15')).toBeVisible();

    // Verify Add to cart button is visible
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // Verify Add to favourites button is visible
    await expect(page.getByRole('button', { name: 'Add to favourites' })).toBeVisible();

    // Verify Related products section
    await expect(page.getByText('Related products')).toBeVisible();
  });
});
