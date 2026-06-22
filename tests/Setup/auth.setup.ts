import { test as setup, expect } from '../../fixtures/fixtures';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup.skip('authenticate', async ({ page, tradingHome }) => {
  // Perform authentication steps. Replace these actions with your own.
  await tradingHome.goto();
  await expect(tradingHome.page).toHaveURL(/tradingtest\.stanwell\.com/);
  
  
  // Wait until the page receives the cookies.
  // Sometimes login flow sets cookies in the process of several redirects.
  // Wait for the final URL to ensure that the cookies are actually set.
  // Alternatively, you can wait until the page reaches a state where all cookies are set.
  await expect(tradingHome.page.getByRole('link', { name: 'Retail Deals' })).toBeVisible();

  // End of authentication steps.
  await tradingHome.page.context().storageState({ path: authFile });
});