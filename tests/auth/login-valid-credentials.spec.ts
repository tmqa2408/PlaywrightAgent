// tests/auth/login-valid-credentials.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';
import { config } from '../../config';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    // Add a small delay between tests to avoid rate limiting
    await page.waitForTimeout(1000);
  });

  test('should login with valid credentials', async ({ page }) => {
    await loginPage.login(
      config.testUser.email,
      config.testUser.password
    );
    
    // Check if login was successful or if we hit rate limiting
    // const isRateLimited = await page.isVisible('.help-block');
    // if (isRateLimited) {
    //   test.skip(true, 'Skipping test due to rate limiting. Please try again later.');
    //   return;
    // }
    
    await loginPage.verifySuccessfulLogin();
  });
});