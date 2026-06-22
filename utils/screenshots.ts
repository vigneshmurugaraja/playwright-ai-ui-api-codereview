import { Page } from '@playwright/test';
import * as path from 'path';

export async function captureFullPage(
  page: Page,
  name: string,
  dir = 'screenshots'
): Promise<string> {
  const filePath = path.join(dir, `${name}-${Date.now()}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}

export async function captureElement(
  page: Page,
  selector: string,
  name: string,
  dir = 'screenshots'
): Promise<string> {
  const filePath = path.join(dir, `${name}-${Date.now()}.png`);
  await page.locator(selector).screenshot({ path: filePath });
  return filePath;
}