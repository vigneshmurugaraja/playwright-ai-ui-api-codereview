import { Page } from '@playwright/test';

export async function goto(page: Page, url: string): Promise<void> {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
}

export async function reload(page: Page): Promise<void> {
  await page.reload({ waitUntil: 'domcontentloaded' });
}

export async function goBack(page: Page): Promise<void> {
  await page.goBack({ waitUntil: 'domcontentloaded' });
}

export async function goForward(page: Page): Promise<void> {
  await page.goForward({ waitUntil: 'domcontentloaded' });
}

export async function getCurrentUrl(page: Page): Promise<string> {
  return page.url();
}