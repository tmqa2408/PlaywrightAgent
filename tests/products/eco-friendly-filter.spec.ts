// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify eco-friendly filter', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify eco-friendly checkbox is initially unchecked
    await expect(page.getByRole('checkbox', { name: 'Show only eco-friendly products' })).not.toBeChecked();

    // Click eco-friendly checkbox to filter
    await page.getByRole('checkbox', { name: 'Show only eco-friendly products' }).click();

    // Verify eco-friendly filter is applied
    await expect(page.getByRole('checkbox', { name: 'Show only eco-friendly products' })).toBeChecked();

    // Uncheck eco-friendly filter
    await page.getByRole('checkbox', { name: 'Show only eco-friendly products' }).click();

    // Verify eco-friendly filter is cleared
    await expect(page.getByRole('checkbox', { name: 'Show only eco-friendly products' })).not.toBeChecked();
  });
});
