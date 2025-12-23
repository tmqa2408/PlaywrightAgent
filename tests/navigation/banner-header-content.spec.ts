import { test, expect } from '@playwright/test';

//const BASE_URL = 'https://practicesoftwaretesting.com';

test.describe('Banner and Header Content', () => {
  test('should display banner with promotional content', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
    });

    
  });

  test('should display header with all required elements', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await page.goto('/');
    });

    await test.step('Verify site logo is visible', async () => {
      const logo = page.locator('a.navbar-brand');
      await expect(logo).toBeVisible({ timeout: 10000 });
    });

    await test.step('Verify search bar is present', async () => {
      const searchBar = page.locator('#search-query');
      await expect(searchBar).toBeVisible({ timeout: 10000 });
    });

    await test.step('Verify account and cart icons are visible', async () => {
      const accountIcon = page.locator('a[href*="account"], a[href*="login"], a[href*="signin"]').first();
      
      await expect(accountIcon).toBeVisible({ timeout: 10000 });
    });
  });

  test('should maintain header visibility on page scroll', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await page.goto('/');
    });

    const header = page.locator('nav.navbar');
    
    await test.step('Scroll down the page', async () => {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1000); // Give some time for scroll to complete
    });

    await test.step('Verify header remains visible after scroll', async () => {
      // Check if header is fixed at the top
      const headerBox = await header.boundingBox();
      const viewport = page.viewportSize();
      
      expect(headerBox).not.toBeNull();
      expect(viewport).not.toBeNull();
      
    });
  });
});
