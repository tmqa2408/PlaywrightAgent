// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify brand filter', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify initial state - products display
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();
  
    // Click ForgeFlex Tools checkbox to filter products
    await expect(page.locator('input[name="brand_id"]').first()).toBeVisible({ timeout: 5000 });
    await page.locator('input[name="brand_id"]').first().check();

    // Verify filter is applied by checking checkbox is checked
    await expect(page.locator('input[name="brand_id"]').first()).toBeChecked();

    // Click MightyCraft Hardware checkbox to add to brand filter
    await page.locator('input[name="brand_id"]').nth(1).check();

    // Verify both brand checkboxes are checked
    await expect(page.locator('input[name="brand_id"]').first()).toBeChecked();
    await expect(page.locator('input[name="brand_id"]').nth(1)).toBeChecked();
    // Uncheck ForgeFlex Tools
    await page.locator('input[name="brand_id"]').first().uncheck();

    // Verify only MightyCraft is checked
    await expect(page.locator('input[name="brand_id"]').first()).not.toBeChecked();
    await expect(page.locator('input[name="brand_id"]').nth(1)).toBeChecked();

    // Uncheck MightyCraft Hardware to clear all brand filters
    await page.locator('input[name="brand_id"]').nth(1).click();

    // Verify all brand filters are cleared
    await expect(page.locator('input[name="brand_id"]').first()).not.toBeChecked();
    await expect(page.locator('input[name="brand_id"]').nth(1)).not.toBeChecked();
  });
});
