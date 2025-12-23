// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify pagination', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify pagination controls appear at bottom of product list
    await expect(page.getByRole('button', { name: 'Page-2' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Page-3' })).toBeVisible();

    // Click on page 2 button
    await page.getByRole('button', { name: 'Page-2' }).click();

    // Verify page 2 products load
    await expect(page.getByText('Sledgehammer')).toBeVisible();

    // Click on page 3 button
    await page.getByRole('button', { name: 'Page-3' }).click();

    // Verify page 3 products load (different products)
    await expect(page.getByText('Chisels Set')).toBeVisible();

    // Click Previous button
    await page.getByRole('button', { name: 'Previous' }).click();

    // Verify page 2 products load again
    await expect(page.getByText('Sledgehammer')).toBeVisible();
  });
});
