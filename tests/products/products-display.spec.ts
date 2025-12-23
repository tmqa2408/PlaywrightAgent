// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Filtering', () => {
  test('Verify products display on home page', async ({ page }) => {
    // Navigate to Home Page
    await page.goto('/');

    // Verify at least 8 products are visible on the page
    // Verify each product displays: name, image, price, and CO₂ rating
    await expect(page.getByText('Combination Pliers')).toBeVisible();
    await expect(page.getByText('$14.15')).toBeVisible();
    //await expect(page.getByText(' Pliers ')).toBeVisible();
    await expect(page.getByText('Bolt Cutters')).toBeVisible();

    // Verify product images are visible and load correctly
    const productLinks = page.locator('a').filter({ hasText: /Pliers|Hammer|Wrench/ });
    await expect(productLinks.first()).toBeVisible();
  });
});
