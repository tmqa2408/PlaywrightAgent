// pages/registration-page.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class RegistrationPage extends BasePage {
  private elements = {
    countryDropdown: 'select[data-test="country"]',
    selectedOption: 'select[data-test="country"] option:checked',
    allOptions: 'select[data-test="country"] option'
  };

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/auth/register');
    return this;
  }

  async selectCountry(country: string) {
    await this.page.locator(this.elements.countryDropdown).selectOption(country);
    return this;
  }

  async getSelectedCountry() {
    return this.page.locator(this.elements.selectedOption).textContent();
  }

  async getAllCountryOptions() {
    return this.page.$$eval(
      'select[data-test="country"] option:not(:first-child)',
      options => options.map(option => option.textContent?.trim() || '')
    );
  }
}