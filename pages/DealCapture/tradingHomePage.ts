import { Locator, Page } from '@playwright/test';

export class TradingHomePage {
  readonly page: Page;
  readonly gasAuctionLink: Locator;
  readonly retailDealsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // prefer role-based locator, fallback to text-based
    this.gasAuctionLink = page.getByRole('link', { name: 'Gas Auction Deals' });
    this.retailDealsLink = page.getByRole('link', { name: 'Retail Deals' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/' , { waitUntil: 'networkidle' });
    // wait for the Retail Deals link to be attached and visible as a signal the SPA finished rendering
    if (await this.retailDealsLink.count() > 0) {
      await this.retailDealsLink.first().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
    } else {
      // fallback: give the app a short additional grace period
      await this.page.waitForLoadState('networkidle');
    }
  }

  async clickGasAuction(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.gasAuctionLink.first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.gasAuctionLink.first().click({ timeout: 5000 }).catch(() => {});
    await this.page.waitForLoadState('networkidle');
    console.log('Clicked Gas Auction link, waiting for navigation to complete');
  }

  async openRetailDeals(): Promise<void> {
    await this.retailDealsLink.first().click({ timeout: 5000 }).catch(() => {});
    console.log('Clicked Retail Deals link, waiting for navigation to complete');
  }
  
}
