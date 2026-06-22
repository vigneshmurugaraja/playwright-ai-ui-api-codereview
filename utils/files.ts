import { Page, Download } from '@playwright/test';
import * as path from 'path';

export async function downloadFile(
  page: Page,
  triggerSelector: string,
  saveDir = 'downloads'
): Promise<string> {
  const [download]: [Download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator(triggerSelector).click(),
  ]);
  const filePath = path.join(saveDir, download.suggestedFilename());
  await download.saveAs(filePath);
  return filePath;
}

export async function uploadViaChooser(
  page: Page,
  triggerSelector: string,
  filePath: string | string[]
): Promise<void> {
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator(triggerSelector).click(),
  ]);
  await chooser.setFiles(filePath);
}