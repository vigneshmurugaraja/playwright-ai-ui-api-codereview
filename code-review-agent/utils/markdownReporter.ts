import { writeFileSync, mkdirSync } from 'fs';
import { dirname, relative } from 'path';
import { Finding } from '../types';

export function writeMarkdownReport(findings: Finding[], outPath: string): void {
  const errors = findings.filter((f) => f.severity === 'error').length;
  const warnings = findings.filter((f) => f.severity === 'warning').length;
  const infos = findings.filter((f) => f.severity === 'info').length;

  const lines: string[] = [
    '# Code Review Report',
    '',
    `**Generated:** ${new Date().toISOString()}`,
    '',
    `| Severity | Count |`,
    `| --- | --- |`,
    `| Error | ${errors} |`,
    `| Warning | ${warnings} |`,
    `| Info | ${infos} |`,
    '',
  ];

  if (findings.length === 0) {
    lines.push('No findings. ✅');
  } else {
    lines.push('| File | Line | Rule | Severity | Message |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const f of findings) {
      const file = relative(process.cwd(), f.file).replace(/\\/g, '/');
      lines.push(`| ${file} | ${f.line} | ${f.rule} | ${f.severity} | ${f.message} |`);
    }
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, lines.join('\n'), 'utf-8');
}