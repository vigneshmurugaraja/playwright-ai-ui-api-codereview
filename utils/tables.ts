import { Page, Locator } from '@playwright/test';

export async function getRowCount(page: Page, tableSelector: string): Promise<number> {
  return page.locator(`${tableSelector} tbody tr`).count();
}

export async function getCellText(
  page: Page,
  tableSelector: string,
  row: number,
  col: number
): Promise<string> {
  const cell = page
    .locator(`${tableSelector} tbody tr`)
    .nth(row)
    .locator('td')
    .nth(col);
  return (await cell.textContent())?.trim() ?? '';
}

export async function getColumnValues(
  page: Page,
  tableSelector: string,
  col: number
): Promise<string[]> {
  const cells = page
    .locator(`${tableSelector} tbody tr td:nth-child(${col + 1})`);
  return (await cells.allTextContents()).map((t) => t.trim());
}

export async function findRowByText(
  page: Page,
  tableSelector: string,
  text: string | RegExp
): Promise<Locator> {
  return page.locator(`${tableSelector} tbody tr`, { hasText: text });
}

export async function clickRowAction(
  page: Page,
  tableSelector: string,
  rowText: string | RegExp,
  actionSelector: string
): Promise<void> {
  const row = page.locator(`${tableSelector} tbody tr`, { hasText: rowText });
  await row.locator(actionSelector).click();
}