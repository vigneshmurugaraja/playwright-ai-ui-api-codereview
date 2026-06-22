import { Page, Response } from '@playwright/test';

export async function waitForResponse(
  page: Page,
  urlPart: string | RegExp,
  timeout = 30_000
): Promise<Response> {
  return page.waitForResponse(
    (res) =>
      (typeof urlPart === 'string'
        ? res.url().includes(urlPart)
        : urlPart.test(res.url())) && res.status() < 400,
    { timeout }
  );
}

export async function mockResponse(
  page: Page,
  urlPattern: string | RegExp,
  body: unknown,
  status = 200
): Promise<void> {
  await page.route(urlPattern, async (route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });
}

export async function blockRequests(
  page: Page,
  urlPattern: string | RegExp
): Promise<void> {
  await page.route(urlPattern, (route) => route.abort());
}