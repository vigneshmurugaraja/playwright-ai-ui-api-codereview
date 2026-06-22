import { Page } from '@playwright/test';

export async function setLocalStorage(
  page: Page,
  key: string,
  value: string
): Promise<void> {
  await page.evaluate(
    ([k, v]) => window.localStorage.setItem(k, v),
    [key, value]
  );
}

export async function getLocalStorage(
  page: Page,
  key: string
): Promise<string | null> {
  return page.evaluate((k) => window.localStorage.getItem(k), key);
}

export async function clearLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => window.localStorage.clear());
}

export async function clearCookies(page: Page): Promise<void> {
  await page.context().clearCookies();
}