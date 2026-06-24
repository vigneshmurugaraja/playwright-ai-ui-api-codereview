import { Page } from '@playwright/test';

export async function getText(page: Page, selector: string): Promise<string> {
  return (await page.locator(selector).textContent())?.trim() ?? '';
}

export async function getInputValue(
  page: Page,
  selector: string
): Promise<string> {
  return page.locator(selector).inputValue();
}

export async function getAttribute(
  page: Page,
  selector: string,
  attribute: string
): Promise<string | null> {
  return page.locator(selector).getAttribute(attribute);
}

export async function isVisible(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).isVisible();
}

export async function isEnabled(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).isEnabled();
}

export async function isChecked(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).isChecked();
}

export async function getElementCount(
  page: Page,
  selector: string
): Promise<number> {
  return page.locator(selector).count();
}

export async function getAllTexts(
  page: Page,
  selector: string
): Promise<string[]> {
  return (await page.locator(selector).allTextContents()).map((t) => t.trim());
}