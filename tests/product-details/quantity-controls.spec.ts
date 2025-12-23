// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Details', () => {
  test('Verify quantity controls on product detail', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Click on first product
    await page.getByRole('link', { name: 'Combination Pliers' }).click();

    // Verify product detail page loads
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // Verify quantity input field exists
    await expect(page.locator('[data-test="quantity"]')).toBeVisible();

    // Verify increase quantity button exists
    await expect(page.locator('[data-test="increase-quantity"]')).toBeVisible();

    // Click increase quantity button
    await page.locator('[data-test="increase-quantity"]').click();

    // Verify quantity value increased
    await expect(page.locator('[data-test="quantity"]')).toHaveValue('2');
  });
});
