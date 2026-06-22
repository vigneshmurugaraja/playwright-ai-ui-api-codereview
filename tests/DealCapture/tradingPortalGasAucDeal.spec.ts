import { test, expect } from '../../fixtures/fixtures';

test.describe('Trading Portal - Gas Auction Deal - Smoke Test', () => {
  test.only('navigate to trading site and open Gas Auction deal', async ({ tradingHome, gasAuction }) => {
    console.log('Navigate to the trading home page');
    await tradingHome.goto();

    console.log('Open Retail Deals menu then wait and click Gas Auction');
    await tradingHome.clickGasAuction();

    console.log('After clicking, check navigation to the Gas Auction route');
    await expect(tradingHome.page).toHaveURL(/.*\/#\/DealCapture\/GasAuctionDeal/, { timeout: 8000 });
    await expect(gasAuction.dealGridItem).toBeVisible({ timeout: 10000 });

    console.log('Gas Auction deal tile found, attempting to open via POM method');
    await gasAuction.openDeal();
    await expect(gasAuction.dealGridItem).toBeVisible({ timeout: 5000 });
    
  });
});
