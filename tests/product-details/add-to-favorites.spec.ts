// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Details', () => {
  test('Verify add to favorites button', async ({ page }) => {
    // Navigate to login page
    await page.goto('/auth/login');

    // Login with valid credentials
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
    await page.locator('[data-test="password"]').fill('welcome01');
    await page.locator('[data-test="login-submit"]').click();

    // Navigate to home page
    await page.goto(process.env.BASE_URL as string);

    // Click on first product
    await page.getByRole('link', { name: 'Combination Pliers' }).click();

    // Verify product detail page loads
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // Verify add to favorites button is visible
    await expect(page.getByRole('button', { name: 'Add to favourites' })).toBeVisible();

    // Click add to favorites button
    await page.getByRole('button', { name: 'Add to favourites' }).click();

    // Verify button is still visible after interaction
    await expect(page.getByRole('button', { name: 'Add to favourites' })).toBeVisible();
  });
});
