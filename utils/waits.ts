import { Page, Locator } from '@playwright/test';

export async function waitForVisible(
  page: Page,
  selector: string,
  timeout = 15_000
): Promise<Locator> {
  const el = page.locator(selector);
  await el.waitFor({ state: 'visible', timeout });
  return el;
}

export async function waitForHidden(
  page: Page,
  selector: string,
  timeout = 15_000
): Promise<void> {
  await page.locator(selector).waitFor({ state: 'hidden', timeout });
}

export async function waitForEnabled(
  page: Page,
  selector: string,
  timeout = 15_000
): Promise<void> {
  await page
    .locator(selector)
    .waitFor({ state: 'attached', timeout });
  await page.waitForFunction(
    (sel) => {
      const node = document.querySelector(sel) as HTMLButtonElement | null;
      return node !== null && !node.disabled;
    },
    selector,
    { timeout }
  );
}

export async function waitForText(
  page: Page,
  selector: string,
  text: string | RegExp,
  timeout = 15_000
): Promise<void> {
  await page.locator(selector, { hasText: text }).waitFor({ timeout });
}

export async function waitForUrl(
  page: Page,
  url: string | RegExp,
  timeout = 30_000
): Promise<void> {
  await page.waitForURL(url, { timeout });
}

export async function waitForNetworkIdle(
  page: Page,
  timeout = 30_000
): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function waitForSpinnerToDisappear(
  page: Page,
  spinnerSelector = '[data-testid="spinner"], .loading, .spinner',
  timeout = 30_000
): Promise<void> {
  const spinner = page.locator(spinnerSelector);
  if (await spinner.count()) {
    await spinner.first().waitFor({ state: 'hidden', timeout });
  }
}