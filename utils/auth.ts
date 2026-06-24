import { BrowserContext, Page } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

/**
 * Saves the current browser context's storage state (cookies + localStorage)
 * so it can be reused to skip login in later tests.
 */
export async function saveAuthState(
  context: BrowserContext,
  filePath = 'playwright/.auth/user.json'
): Promise<void> {
  const absolute = path.resolve(filePath);
  fs.mkdirSync(path.dirname(absolute), { recursive: true });
  await context.storageState({ path: absolute });
}

/**
 * Returns the storage-state path if it exists, otherwise undefined.
 * Useful in playwright.config.ts to conditionally reuse auth.
 */
export function getAuthStatePath(
  filePath = 'playwright/.auth/user.json'
): string | undefined {
  const absolute = path.resolve(filePath);
  return fs.existsSync(absolute) ? absolute : undefined;
}

/**
 * Generic login helper — fill credentials and submit.
 * Adapt selectors per application or pass them in.
 */
export async function login(
  page: Page,
  options: {
    url: string;
    username: string;
    password: string;
    usernameSelector?: string;
    passwordSelector?: string;
    submitSelector?: string;
  }
): Promise<void> {
  const {
    url,
    username,
    password,
    usernameSelector = '#username',
    passwordSelector = '#password',
    submitSelector = 'button[type="submit"]',
  } = options;

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.locator(usernameSelector).fill(username);
  await page.locator(passwordSelector).fill(password);
  await page.locator(submitSelector).click();
}