import { test as base, BrowserContext, Page } from '@playwright/test';
import { TradingHomePage } from '../pages/DealCapture/tradingHomePage';
import { GasAuctionPage } from '../pages/DealCapture/gasAuctionPage';
import { GoogleHomePage } from '@pages/example/googleHomePage';

export type UiFixtures = {
  authContext: BrowserContext;
  authPage: Page;
  tradingHome: TradingHomePage;
  gasAuction: GasAuctionPage;
  googleHome: GoogleHomePage;
};

export const uiTest = base.extend<UiFixtures>({
  authContext: async ({ browser }, use) => {
    // Create a context without explicit credentials so the global
    // `use.httpCredentials` from playwright.config.ts is applied uniformly.
    const context = await browser.newContext();
    await use(context);
    await context.close();
  },

  authPage: async ({ authContext }, use) => {
    const page = await authContext.newPage();
    await use(page);
    await page.close();
  },

  tradingHome: async ({ authPage }, use) => {
    await use(new TradingHomePage(authPage));
  },

  gasAuction: async ({ authPage }, use) => {
    await use(new GasAuctionPage(authPage));
  },

  googleHome: async ({ authPage }, use) => {
    await use(new GoogleHomePage(authPage));
  },
});