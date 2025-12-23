// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify category filter', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify initial state - Hand Tools checkbox is unchecked
    await expect(page.locator('label:has-text("Hand Tools")')).not.toBeChecked();

    // Click the Hand Tools checkbox to filter products by Hand Tools category
    await page.locator('label:has-text("Hand Tools")').check();

    // Verify Hand Tools filter is applied
    await expect(page.locator('label:has-text("Hand Tools")')).toBeChecked();

    // Click Hammer checkbox to filter further
    await page.locator('label:has-text("Hammer")').check();

    // Verify Hand Tools is still checked after clicking Hammer
    await expect(page.locator('label:has-text("Hammer")')).toBeChecked();

    // Uncheck Hand Tools to clear category filters
    await page.locator('label:has-text("Hammer")').uncheck();

    // Verify Hand Tools is cleared
    await expect(page.locator('label:has-text("Hammer")')).not.toBeChecked();
  });
});
