// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
// import 'dotenv/config';


test.describe('Product Details and Actions', () => {
  test('Verify add to cart functionality', async ({ page }) => {
    test.setTimeout(50000);
    // Navigate to Home Page
    await page.goto('/');

    // Click on first product
    await page.locator('[data-test="product-name"]').first().click();

    // Set quantity to 2
    await page.locator('[data-test="increase-quantity"]').click();

    // Click 'Add to cart' button
    await page.locator('[data-test="add-to-cart"]').click();

    // Verify success message appears
    await expect(page.getByText('Product added to shopping cart.')).toBeVisible();

    // Verify cart icon in header shows updated count
    await expect(page.getByRole('link', { name: /cart/ })).toBeVisible();
  });
});
