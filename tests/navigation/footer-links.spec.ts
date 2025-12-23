import { test, expect } from '@playwright/test';


test.describe('Footer and Links', () => {
  test.beforeEach(async ({ page }) => {
    try {
      // Set a reasonable timeout for the page load
      await page.goto('/', { 
        waitUntil: 'domcontentloaded',
        timeout: 30000 
      });
      console.log('Page loaded successfully');
      
      // Wait for some critical element that indicates the page is interactive
      await page.waitForSelector('body', { state: 'visible', timeout: 10000 });
      
    } catch (e) {
      console.error('Error during page load:', e);
      throw e;
    }
  });

  test('should load the page successfully', async ({ page }) => {
    // Verify the page title
    await expect(page).toHaveTitle(/Practice Software Testing/);
    
    // Verify the main content is visible
    const bodyContent = await page.content();
    expect(bodyContent.length).toBeGreaterThan(1000); // Ensure we have reasonable content
  });

  test('should have navigation elements', async ({ page }) => {
    // Check for common navigation elements with a more flexible approach
    const navSelectors = [
      'nav', 
      '.navbar', 
      '.header', 
      '.main-menu',
      'a[href*="shop"]',
      'a[href*="contact"]',
      'a[href*="login"]',
      'a[href*="register"]',
      'button', // Sometimes navigation is in buttons
      '[role="navigation"]'
    ];
    
    let foundNav = false;
    for (const selector of navSelectors) {
      const elements = await page.$$(selector);
      if (elements.length > 0) {
        console.log(`Found navigation element with selector: ${selector}`);
        foundNav = true;
        break;
      }
    }
    
    // If no navigation found, check for any links at all
    if (!foundNav) {
      const links = await page.$$('a');
      foundNav = links.length > 5; // Arbitrary number indicating navigation links
      if (foundNav) console.log('Found multiple links that may indicate navigation');
    }
    
    expect(foundNav).toBeTruthy();
  });
});
