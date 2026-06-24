import { Finding, RuleContext } from '../types';
import { reviewFileWithLlm } from '../utils/llmClient';
import { agentConfig } from '../agent.config';

type RawAiFinding = Omit<Finding, 'file' | 'source'>;

export async function runAiReview(contexts: RuleContext[]): Promise<Finding[]> {
  const targets = contexts.slice(0, agentConfig.ai.maxFiles); // cost guard
  const findings: Finding[] = [];

  for (const ctx of targets) {
    try {
      const raw = await reviewFileWithLlm(ctx.filePath, ctx.lines.join('\n'));
      const parsed = JSON.parse(raw) as { findings: RawAiFinding[] };
      for (const f of parsed.findings) {
        findings.push({ ...f, file: ctx.filePath, source: 'ai' });
      }
    } catch (err) {
      console.warn(`AI review skipped for ${ctx.filePath}:`, err);
    }
  }
  return findings;
}