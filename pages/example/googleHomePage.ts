import { Locator, Page } from '@playwright/test';

export class GoogleHomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly chromeButton: Locator;
  readonly firstResultHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('combobox', { name: 'Search' });
    this.chromeButton = page.getByRole('button', { name: 'Don\'t use Chrome' });
    this.firstResultHeading = page.locator('h3').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.google.com', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle');
  }

  async acceptConsentIfPresent(): Promise<void> {
    await this.chromeButton.click({ timeout: 3000 }).catch(() => {});
    // if ((await btn.count()) > 0) {
    //   try {
    //     await btn.waitFor({ state: 'visible', timeout: 3000 });
    //     await btn.click({ timeout: 5000 });
    //     await this.page.waitForLoadState('networkidle');
    //   } catch {
    //     // ignore if consent isn't actionable
    //   }
    // }
  }

  async search(query: string): Promise<void> {
    await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.searchInput.fill(query, { timeout: 10000 });
    await this.searchInput.press('Enter');
    await this.page.waitForURL(/search\?q=/, { timeout: 15000 });
  }
}
