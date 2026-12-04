import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('temporary check: standard_user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});
