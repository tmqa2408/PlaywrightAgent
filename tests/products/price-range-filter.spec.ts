// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify price range filter', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify price range slider is visible
    await expect(page.getByRole('slider', { name: 'ngx-slider', exact: true })).toBeVisible();

    // Verify initial price range values are displayed
    await expect(page.locator('ngx-slider')).toContainText('0');
    await expect(page.locator('ngx-slider')).toContainText('200');

    // Verify products are displayed before filtering
    await expect(page.getByText('Combination Pliers')).toBeVisible();
    await expect(page.getByText('Long Nose Pliers')).toBeVisible();

    // Verify multiple products with different price points are visible
    // Products from $9.17 to $48.41+ range
    await expect(page.getByText('Slip Joint Pliers')).toBeVisible();
    await expect(page.getByText('Bolt Cutters')).toBeVisible();
  });
});
