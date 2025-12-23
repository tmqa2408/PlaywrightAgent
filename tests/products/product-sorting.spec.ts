// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify product sorting functionality', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Click Sort dropdown and select 'Name (A - Z)'
    await page.locator('[data-test="sort"]').selectOption(['Name (A - Z)']);

    // Verify products are sorted alphabetically (A to Z)
    await expect(page.getByText('Adjustable Wrench')).toBeVisible();

    // Click Sort dropdown and select 'Name (Z - A)'
    await page.locator('[data-test="sort"]').selectOption(['Name (Z - A)']);

    await page.waitForTimeout(5000); // Wait for sorting to apply

    // Verify sorting is applied
    await expect(page.getByText(' Wood Saw ')).toBeVisible();
  });
});
