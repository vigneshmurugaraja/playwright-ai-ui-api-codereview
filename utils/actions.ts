import { Page, Locator, expect } from '@playwright/test';

export async function click(page: Page, selector: string): Promise<void> {
  await page.locator(selector).click();
}

export async function clickByRole(
  page: Page,
  role: Parameters<Page['getByRole']>[0],
  name: string | RegExp
): Promise<void> {
  await page.getByRole(role, { name }).click();
}

export async function doubleClick(page: Page, selector: string): Promise<void> {
  await page.locator(selector).dblclick();
}

export async function rightClick(page: Page, selector: string): Promise<void> {
  await page.locator(selector).click({ button: 'right' });
}

export async function fill(page: Page, selector: string, text: string): Promise<void> {
  const el = page.locator(selector);
  await el.fill(text);
  await expect(el).toHaveValue(text);
}

export async function typeSlowly(
  page: Page,
  selector: string,
  text: string,
  delayMs = 50
): Promise<void> {
  await page.locator(selector).pressSequentially(text, { delay: delayMs });
}

export async function clearField(page: Page, selector: string): Promise<void> {
  await page.locator(selector).clear();
}

export async function check(page: Page, selector: string): Promise<void> {
  await page.locator(selector).check();
}

export async function uncheck(page: Page, selector: string): Promise<void> {
  await page.locator(selector).uncheck();
}

export async function hover(page: Page, selector: string): Promise<void> {
  await page.locator(selector).hover();
}

export async function dragAndDrop(
  page: Page,
  sourceSelector: string,
  targetSelector: string
): Promise<void> {
  await page.locator(sourceSelector).dragTo(page.locator(targetSelector));
}

export async function uploadFile(
  page: Page,
  selector: string,
  filePath: string | string[]
): Promise<void> {
  await page.locator(selector).setInputFiles(filePath);
}

export async function focus(page: Page, selector: string): Promise<void> {
  await page.locator(selector).focus();
}

export async function scrollIntoView(page: Page, selector: string): Promise<void> {
  await page.locator(selector).scrollIntoViewIfNeeded();
}