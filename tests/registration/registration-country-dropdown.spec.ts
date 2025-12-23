import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../../pages/registration-page';
import { config } from '../../config';

test.describe('Registration Country Dropdown', () => {
  let registrationPage: RegistrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.navigate();
  });

  test('should select country from dropdown', async () => {
    const country = 'United States of America (the)';
    await registrationPage.selectCountry(country);
    const selectedCountry = await registrationPage.getSelectedCountry();
    expect(selectedCountry).toBe(country);
  });

  test('should have default country selected', async () => {
    const defaultCountry = await registrationPage.getSelectedCountry();
    expect(defaultCountry).toBe('Your country *');
  });

  test('should display country options', async () => {
    const options = await registrationPage.getAllCountryOptions();
    expect(options.length).toBeGreaterThan(0);
  });
});
