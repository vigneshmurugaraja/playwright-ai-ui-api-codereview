import { test, expect } from '../../fixtures/fixtures';
import { describeTest, step, link, attachScreenshot } from '../../utils';

test.describe('Trading Portal - Verify Login', () => {
  test('launch and verify trading site is reachable with auth @smoke', async ({ tradingHome }) => {
    await describeTest({
      feature: 'Trading Portal',
      story: 'Authentication',
      severity: 'blocker',
      owner: 'Vignesh Murugaraja',
      tags: ['smoke', 'login', 'ui'],
      description:
        'Verifies the trading site is reachable with HTTP auth and key deal links are visible.',
    });
    await link('https://jira.example.com/browse/TRD-001', 'TRD-001', 'tms');

    await step('Navigate to the trading portal', async () => {
      await tradingHome.goto();
      await expect(tradingHome.page).toHaveURL(/tradingtest\.stanwell\.com/);
    });

    await step('Verify "Retail Deals" link is visible', async () => {
      await expect(
        tradingHome.page.getByRole('link', { name: 'Retail Deals' })
      ).toBeVisible();
    });

    await step('Verify "Gas Auction Deals" link is visible', async () => {
      await expect(
        tradingHome.page.getByRole('link', { name: 'Gas Auction Deals' })
      ).toBeVisible();
    });

    await step('Capture landing page', async () => {
      await attachScreenshot(tradingHome.page, 'trading-portal-landing');
    });
  });
});