import { expect } from '@playwright/test';
import { query, querySingle, queryScalar } from './database';

/**
 * Asserts a query returns at least one row.
 */
export async function assertRecordExists(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<void> {
  const rows = await query(sqlText, params);
  expect(rows.length, `Expected at least one record for: ${sqlText}`).toBeGreaterThan(0);
}

/**
 * Asserts a query returns no rows.
 */
export async function assertNoRecord(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<void> {
  const rows = await query(sqlText, params);
  expect(rows.length, `Expected no records for: ${sqlText}`).toBe(0);
}

/**
 * Asserts the row count matches the expected value.
 */
export async function assertRowCount(
  sqlText: string,
  expectedCount: number,
  params: Record<string, unknown> = {}
): Promise<void> {
  const rows = await query(sqlText, params);
  expect(rows.length).toBe(expectedCount);
}

/**
 * Asserts a scalar value equals the expected value.
 */
export async function assertScalarEquals<T>(
  sqlText: string,
  expected: T,
  params: Record<string, unknown> = {}
): Promise<void> {
  const value = await queryScalar<T>(sqlText, params);
  expect(value).toBe(expected);
}

/**
 * Asserts a specific column in the first row equals the expected value.
 */
export async function assertColumnEquals<T>(
  sqlText: string,
  column: string,
  expected: T,
  params: Record<string, unknown> = {}
): Promise<void> {
  const row = await querySingle<Record<string, T>>(sqlText, params);
  expect(row, `No row returned for: ${sqlText}`).not.toBeNull();
  expect(row?.[column]).toBe(expected);
}