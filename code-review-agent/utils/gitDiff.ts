import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { resolve } from 'path';

/**
 * Returns absolute paths of changed .ts files.
 * mode 'staged'  -> git diff --cached
 * mode 'changed' -> staged + unstaged + untracked
 */
export function getChangedFiles(mode: 'staged' | 'changed'): string[] {
  const cmds =
    mode === 'staged'
      ? ['git diff --cached --name-only --diff-filter=ACMR']
      : [
          'git diff --name-only --diff-filter=ACMR',
          'git diff --cached --name-only --diff-filter=ACMR',
          'git ls-files --others --exclude-standard',
        ];

  const files = new Set<string>();
  for (const cmd of cmds) {
    const out = execSync(cmd, { encoding: 'utf-8' }).trim();
    if (!out) continue;
    for (const rel of out.split(/\r?\n/)) {
      if (rel.endsWith('.ts')) files.add(resolve(process.cwd(), rel));
    }
  }
  return [...files].filter((f) => existsSync(f));
}