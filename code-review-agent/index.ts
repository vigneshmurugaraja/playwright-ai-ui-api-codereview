import { runReview } from './reviewer';
import { printReport } from './utils/logger';
import { writeMarkdownReport } from './utils/markdownReporter';
import { getChangedFiles } from './utils/gitDiff';
import { agentConfig } from './agent.config';

function hasFlag(name: string): boolean {
  return process.argv.includes(name);
}

async function main(): Promise<void> {
  if (hasFlag('--ai')) agentConfig.ai.enabled = true; // CLI override

  const mode = hasFlag('--staged') ? 'staged' : hasFlag('--changed') ? 'changed' : 'all';

  let files: string[] | undefined;
  if (mode !== 'all') {
    files = getChangedFiles(mode).filter(
      (f) => /[\\/](tests|pages|fixtures)[\\/]/.test(f) && f.endsWith('.ts'),
    );
    if (files.length === 0) {
      console.log(`No changed test files to review (mode: ${mode}).`);
      return;
    }
  }

  const findings = await runReview(files);
  printReport(findings);

  if (hasFlag('--report')) {
    const outPath = 'review-report/report.md';
    writeMarkdownReport(findings, outPath);
    console.log(`\nMarkdown report written to ${outPath}`);
  }

  const hasErrors = findings.some((f) => f.severity === 'error');
  if (agentConfig.failOnError && hasErrors) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});