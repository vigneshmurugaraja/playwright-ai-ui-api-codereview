import chalk from 'chalk';
import { Finding } from '../types';

const color = {
  error: chalk.red,
  warning: chalk.yellow,
  info: chalk.cyan,
};

export function printReport(findings: Finding[]): void {
  if (findings.length === 0) {
    console.log(chalk.green('✓ Code review passed. No findings.'));
    return;
  }
  for (const f of findings) {
    const tag = color[f.severity](`[${f.severity.toUpperCase()}]`);
    console.log(`${tag} ${f.file}:${f.line} (${f.rule})\n   ${f.message}`);
  }
  const errors = findings.filter((f) => f.severity === 'error').length;
  console.log(`\nTotal: ${findings.length} | Errors: ${errors}`);
}