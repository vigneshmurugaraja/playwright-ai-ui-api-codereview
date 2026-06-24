import * as fs from 'fs';
import * as path from 'path';

export type DataRow = Record<string, string>;

/**
 * Reads a JSON file and returns the parsed array of objects.
 * Expects the file to contain an array (e.g. test data sets).
 */
export function readJson<T = unknown>(filePath: string): T {
  const absolute = path.resolve(filePath);
  const raw = fs.readFileSync(absolute, 'utf-8');
  return JSON.parse(raw) as T;
}

/**
 * Reads a JSON file expected to contain an array of test-data objects.
 */
export function readJsonArray<T = Record<string, unknown>>(
  filePath: string
): T[] {
  const data = readJson<T | T[]>(filePath);
  return Array.isArray(data) ? data : [data];
}

/**
 * Minimal, dependency-free CSV parser.
 * - First row is treated as the header.
 * - Supports quoted fields, escaped quotes ("") and commas inside quotes.
 * - Returns an array of objects keyed by header names.
 */
export function readCsv(filePath: string, delimiter = ','): DataRow[] {
  const absolute = path.resolve(filePath);
  const content = fs.readFileSync(absolute, 'utf-8');
  return parseCsv(content, delimiter);
}

export function parseCsv(content: string, delimiter = ','): DataRow[] {
  const rows = splitCsvRows(content);
  if (rows.length === 0) return [];

  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const row: DataRow = {};
    headers.forEach((header, i) => {
      row[header] = (cells[i] ?? '').trim();
    });
    return row;
  });

  function splitCsvRows(text: string): string[][] {
    const result: string[][] = [];
    let field = '';
    let row: string[] = [];
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const next = text[i + 1];

      if (inQuotes) {
        if (char === '"' && next === '"') {
          field += '"';
          i++;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          field += char;
        }
      } else if (char === '"') {
        inQuotes = true;
      } else if (char === delimiter) {
        row.push(field);
        field = '';
      } else if (char === '\n') {
        row.push(field);
        result.push(row);
        row = [];
        field = '';
      } else if (char === '\r') {
        // ignore — handled by \n
      } else {
        field += char;
      }
    }
    // push trailing field/row if present
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      result.push(row);
    }
    return result.filter((r) => r.some((c) => c.trim() !== ''));
  }
}

/**
 * Writes an array of objects to a JSON file (useful for snapshotting results).
 */
export function writeJson(filePath: string, data: unknown): void {
  const absolute = path.resolve(filePath);
  fs.mkdirSync(path.dirname(absolute), { recursive: true });
  fs.writeFileSync(absolute, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * Loads test data from a JSON or CSV file based on the file extension.
 */
export function loadData(filePath: string): DataRow[] {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.json') return readJsonArray<DataRow>(filePath);
  if (ext === '.csv') return readCsv(filePath);
  throw new Error(`Unsupported data file type: ${ext}`);
}

/**
 * Type-safe coercion helpers for CSV string values.
 */
export const coerce = {
  toNumber: (value: string): number => Number(value),
  toBoolean: (value: string): boolean =>
    ['true', '1', 'yes', 'y'].includes(value.trim().toLowerCase()),
  toArray: (value: string, sep = '|'): string[] =>
    value.split(sep).map((v) => v.trim()).filter(Boolean),
};