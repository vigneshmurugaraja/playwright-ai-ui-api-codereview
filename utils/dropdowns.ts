import { Page } from '@playwright/test';

export async function selectByValue(
  page: Page,
  selector: string,
  value: string
): Promise<void> {
  await page.locator(selector).selectOption({ value });
}

export async function selectByLabel(
  page: Page,
  selector: string,
  label: string
): Promise<void> {
  await page.locator(selector).selectOption({ label });
}

export async function selectByIndex(
  page: Page,
  selector: string,
  index: number
): Promise<void> {
  await page.locator(selector).selectOption({ index });
}

export async function getSelectedOption(
  page: Page,
  selector: string
): Promise<string> {
  return page.locator(selector).inputValue();
}

/** For custom (non-native) dropdowns: open trigger then click option by text. */
export async function selectCustomOption(
  page: Page,
  triggerSelector: string,
  optionText: string | RegExp
): Promise<void> {
  await page.locator(triggerSelector).click();
  await page.getByRole('option', { name: optionText }).click();
}