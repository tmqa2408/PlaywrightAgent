// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing', () => {
  test('Verify product not found handling', async ({ page }) => {
    // Navigate to product page with non-existent product ID
    await page.goto('https://practicesoftwaretesting.com/product/invalid-id-123456');

    // Verify that the element with class "container" does not have attribute "data-test" with value "invalid-id-123456"
    await expect(page.locator('[data-test="product-name"]')).toHaveCount(0);
    await expect(page.locator('[data-test="product-price"]')).toHaveCount(0);
    await expect(page.locator('[data-test="add-to-cart"]')).toHaveCount(0);

      // Основного layout блока продукта нет
    await expect(page.locator('.col-md-6')).toHaveCount(0);

      // Fallback UI должен показывать только Related products
    await expect(page.getByRole('heading', { name: 'Related products' })).toBeVisible();
  });
});
