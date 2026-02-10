import { test, expect } from '@playwright/test';
import { BankLoginPage } from '../../pages/bank/BankLoginPage.js';
import { DashboardPage } from '../../pages/bank/DashboardPage.js';
import { getValidBankUser, hasValidBankUser } from '../../test-data/credentials.js';

test('Bank - login and verify transactions (POM)', async ({ page }) => {
  test.skip(
    !hasValidBankUser(),
    'BANK_VALID_EMAIL/BANK_VALID_PASSWORD not set. Create a .env (see .env.example) to run bank dashboard tests.'
  );

  const bankUser = getValidBankUser();

  const login = new BankLoginPage(page);
  await login.goto();
  await login.login(bankUser);

  const dashboard = new DashboardPage(page);
  await dashboard.assertLoaded();

  await dashboard.openTransactions();
  await dashboard.waitForAmounts();

  await expect(page.getByRole('heading', { name: /transactions/i })).toBeVisible();
});
