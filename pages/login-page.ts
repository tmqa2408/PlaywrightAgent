// pages/login-page.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class LoginPage extends BasePage {
  private elements = {
    emailInput: '[data-test="email"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-submit"]',
    accountHeading: 'h1:has-text("My account")',
    profileButton: '[data-test="nav-menu"]',
    errorMessage: '.help-block'  // Add error message locator
  };

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/auth/login');
    // Wait for the login form to be visible
    await this.page.waitForSelector(this.elements.emailInput, { state: 'visible' });
    return this;
  }

  async login(email: string, password: string) {
    await this.page.locator(this.elements.emailInput).fill(email);
    await this.page.locator(this.elements.passwordInput).fill(password);
    await this.page.locator(this.elements.loginButton).click();
    
    // Wait for either success or error state
    await Promise.race([
      this.page.waitForURL('**/account'),
      this.page.waitForSelector(this.elements.errorMessage, { state: 'visible' })
    ]);
    
    return this;
  }

  async verifySuccessfulLogin() {
    // Check if we're on the account page
    await this.page.waitForURL('**/account');
    await expect(this.page.locator(this.elements.accountHeading)).toBeVisible();
    await expect(this.page.locator(this.elements.profileButton)).toBeVisible();
    return this;
  }
}