import { test, expect } from '../../fixtures/fixtures';


test.describe('Trading Portal - Verify Login', () => {
  test('launch and verify trading site is reachable with auth', async ({ tradingHome }) => {
    await tradingHome.goto();
    await expect(tradingHome.page).toHaveURL(/tradingtest\.stanwell\.com/);
    await expect(tradingHome.page.getByRole('link', { name: 'Retail Deals' })).toBeVisible();
    await expect(tradingHome.page.getByRole('link', { name: 'Gas Auction Deals' })).toBeVisible();
  });
});