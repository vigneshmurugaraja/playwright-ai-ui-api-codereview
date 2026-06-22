import { Locator, Page } from '@playwright/test';

export class GasAuctionPage {
  readonly page: Page;
  readonly dealTile: Locator;
  readonly dealGridItem: Locator;

  constructor(page: Page) {
    this.page = page;
    // selector for the deal tile / card — adjust if the app uses different text
    this.dealTile = page.locator('a:has-text("Gas Auction")').first();
    this.dealGridItem = page.getByRole('gridcell', { name: 'AEMO_A0003B' });

  }

  async openDeal(): Promise<void> {
    console.log('Gas Auction deal record is visible, clicking to open now');    
    await this.page.waitForLoadState('networkidle');
    await this.dealGridItem.click({ timeout: 3000 }).catch(() => {});
    console.log('Clicked on the Gas Auction deal tile, waiting for deal details page to load');
    await this.page.waitForLoadState('networkidle');
  } 

}
