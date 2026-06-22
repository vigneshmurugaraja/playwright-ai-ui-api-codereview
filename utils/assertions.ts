import { Page, expect } from '@playwright/test';

export async function assertVisible(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeVisible();
}

export async function assertHidden(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeHidden();
}

export async function assertText(
  page: Page,
  selector: string,
  text: string | RegExp
): Promise<void> {
  await expect(page.locator(selector)).toHaveText(text);
}

export async function assertContainsText(
  page: Page,
  selector: string,
  text: string | RegExp
): Promise<void> {
  await expect(page.locator(selector)).toContainText(text);
}

export async function assertValue(
  page: Page,
  selector: string,
  value: string | RegExp
): Promise<void> {
  await expect(page.locator(selector)).toHaveValue(value);
}

export async function assertEnabled(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeEnabled();
}

export async function assertDisabled(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeDisabled();
}

export async function assertChecked(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeChecked();
}

export async function assertCount(
  page: Page,
  selector: string,
  count: number
): Promise<void> {
  await expect(page.locator(selector)).toHaveCount(count);
}

export async function assertUrl(page: Page, url: string | RegExp): Promise<void> {
  await expect(page).toHaveURL(url);
}

export async function assertTitle(
  page: Page,
  title: string | RegExp
): Promise<void> {
  await expect(page).toHaveTitle(title);
}

export async function assertAttribute(
  page: Page,
  selector: string,
  attribute: string,
  value: string | RegExp
): Promise<void> {
  await expect(page.locator(selector)).toHaveAttribute(attribute, value);
}