import { agentConfig } from './agent.config';
import { allRules } from './rules';
import { collectFiles, collectFromPaths } from './utils/fileScanner';
import { Finding, RuleContext } from './types';

export async function runReview(filePaths?: string[]): Promise<Finding[]> {
  const contexts: RuleContext[] =
    filePaths && filePaths.length > 0
      ? collectFromPaths(filePaths)
      : await collectFiles(agentConfig.scanGlobs, agentConfig.ignoreGlobs);

  const findings: Finding[] = [];
  for (const ctx of contexts) {
    for (const rule of allRules) {
      findings.push(...rule(ctx));
    }
  }
  return findings;
}