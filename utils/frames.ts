import { Page, FrameLocator } from '@playwright/test';

export function getFrame(page: Page, frameSelector: string): FrameLocator {
  return page.frameLocator(frameSelector);
}

export async function clickInFrame(
  page: Page,
  frameSelector: string,
  elementSelector: string
): Promise<void> {
  await page.frameLocator(frameSelector).locator(elementSelector).click();
}

export async function fillInFrame(
  page: Page,
  frameSelector: string,
  elementSelector: string,
  text: string
): Promise<void> {
  await page.frameLocator(frameSelector).locator(elementSelector).fill(text);
}