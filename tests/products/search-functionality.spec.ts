// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify search functionality', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Click on Search textbox in filter panel
    // Type 'Hammer' in search box
    await page.locator('[data-test="search-query"]').fill('Hammer');

    // Click Search button
    await page.locator('[data-test="search-submit"]').click();

    // Verify only products with 'Hammer' in name display
    await expect(page.getByText('Searched for: Hammer')).toBeVisible();
    await expect(page.getByText('Hammer')).toBeVisible();

    // Clear search box by clicking X button
    await page.locator('[data-test="search-reset"]').click();

    // Verify all products display again
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });
});
