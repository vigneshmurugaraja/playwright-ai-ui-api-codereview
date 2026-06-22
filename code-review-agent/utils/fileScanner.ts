import fg from 'fast-glob';
import { readFileSync } from 'fs';
import { RuleContext } from '../types';

export async function collectFiles(
  scanGlobs: string[],
  ignoreGlobs: string[],
): Promise<RuleContext[]> {
  const files = await fg(scanGlobs, { ignore: ignoreGlobs, absolute: true });
  return toContexts(files);
}

export function collectFromPaths(filePaths: string[]): RuleContext[] {
  return toContexts(filePaths);
}

function toContexts(files: string[]): RuleContext[] {
  return files.map((filePath) => ({
    filePath,
    lines: readFileSync(filePath, 'utf-8').split(/\r?\n/),
  }));
}