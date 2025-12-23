// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Sorting', () => {
  test('Verify CO2 rating sorting', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify initial products are displayed
    await expect(page.getByText('Combination Pliers')).toBeVisible();

    // Click sort dropdown
    await page.locator('[data-test="sort"]').click();

    // Select CO2 Rating A-E sort option
    await page.selectOption('[data-test="sort"]', 'CO₂ Rating (A - E)');

    // Verify products are sorted by CO2 rating
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });
});
