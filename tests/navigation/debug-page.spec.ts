import { test, expect } from '@playwright/test';

test.describe('Debug Page Structure', () => {
  test('should log page structure', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('domcontentloaded');
    
    // Log the page title
    console.log('Page title:', await page.title());
    
    // Log all header elements
    const headers = await page.$$eval('header, .header, nav, .navbar, [role="banner"]', 
      elements => elements.map((el, i) => ({
        index: i,
        tag: el.tagName,
        classes: el.className,
        id: el.id || 'none',
        text: el.textContent?.trim().substring(0, 50) + '...',
        html: el.outerHTML.substring(0, 200) + '...'
      }))
    );
    
    console.log('Header elements found:', JSON.stringify(headers, null, 2));
    
    // Log all images that might be logos
    const logoImages = await page.$$eval('img', 
      images => images.map((img, i) => ({
        index: i,
        src: img.src,
        alt: img.alt || 'none',
        class: img.className,
        parentHtml: img.parentElement?.outerHTML.substring(0, 200) + '...'
      }))
    );
    
    const possibleLogos = logoImages.filter(img => 
      (img.alt && (img.alt.toLowerCase().includes('logo') || 
                   img.alt.toLowerCase().includes('brand'))) || 
      (img.src && img.src.toLowerCase().includes('logo')) ||
      (img.class && img.class.toLowerCase().includes('logo'))
    );
    
    console.log('Possible logo images:', JSON.stringify(possibleLogos, null, 2));
    
    // Log all navigation elements
    const navElements = await page.$$eval('nav, [role="navigation"], .nav, .navbar', 
      elements => elements.map((el, i) => ({
        index: i,
        tag: el.tagName,
        classes: el.className,
        id: el.id || 'none',
        text: el.textContent?.trim().substring(0, 50) + '...',
        html: el.outerHTML.substring(0, 200) + '...'
      }))
    );
    
    console.log('Navigation elements found:', JSON.stringify(navElements, null, 2));
    
    // Take a screenshot for visual reference
    await page.screenshot({ path: 'debug-screenshot.png', fullPage: true });
    
    // Log the entire HTML for debugging
    const html = await page.content();
    console.log('Page HTML (first 2000 chars):', html.substring(0, 2000));
  });
});
