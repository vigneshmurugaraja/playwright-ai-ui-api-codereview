import { agentConfig } from './agent.config';
import { allRules } from './rules';
import { runAiReview } from './rules/aiReviewer';
import { collectFiles, collectFromPaths } from './utils/fileScanner';
import { Finding, RuleContext } from './types';

export async function runReview(filePaths?: string[]): Promise<Finding[]> {
  const contexts: RuleContext[] =
    filePaths && filePaths.length > 0
      ? collectFromPaths(filePaths)
      : await collectFiles(agentConfig.scanGlobs, agentConfig.ignoreGlobs);

  const findings: Finding[] = [];

  // Fast, deterministic rules (unchanged)
  for (const ctx of contexts) {
    for (const rule of allRules) {
      findings.push(...rule(ctx));
    }
  }

  // Optional LLM pass — tag findings with source: 'ai'
  if (agentConfig.ai.enabled) {
    findings.push(...(await runAiReview(contexts)));
  }

  return findings;
}