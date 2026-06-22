import { Page } from '@playwright/test';

export async function pressKey(page: Page, key: string): Promise<void> {
  await page.keyboard.press(key);
}

export async function pressEnter(page: Page): Promise<void> {
  await page.keyboard.press('Enter');
}

export async function pressEscape(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
}

export async function pressTab(page: Page): Promise<void> {
  await page.keyboard.press('Tab');
}

export async function selectAll(page: Page): Promise<void> {
  await page.keyboard.press('Control+A');
}

export async function copy(page: Page): Promise<void> {
  await page.keyboard.press('Control+C');
}

export async function paste(page: Page): Promise<void> {
  await page.keyboard.press('Control+V');
}