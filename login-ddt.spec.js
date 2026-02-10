import { test, expect } from '../fixtures/test-with-logger.js';
import { BankLoginPage } from '../../pages/bank/BankLoginPage.js';
import { DashboardPage } from '../../pages/bank/DashboardPage.js';
import { bankUsers, hasValidBankUser } from '../../test-data/credentials.js';

test.describe('Mini Bank - Data Driven Login', () => {
  for (const u of bankUsers) {
    test(`login ${u.expectSuccess ? 'valid' : 'invalid'} user ${u.email}`, async ({ page }) => {
      // Only the success case requires real credentials.
      test.skip(
        u.expectSuccess && !hasValidBankUser(),
        'BANK_VALID_EMAIL/BANK_VALID_PASSWORD not set. Create a .env (see .env.example) to run bank valid-user tests.'
      );

      const login = new BankLoginPage(page);
      await login.goto();
      await login.login({ email: u.email, password: u.password });

      if (u.expectSuccess) {
        const dash = new DashboardPage(page);
        await dash.assertLoaded();
      } else {
        await expect(page).toHaveURL(/\/login/);
      }
    });
  }
});
