import { Finding, Rule } from '../types';

const noBareTruthy: Rule = ({ filePath, lines }) => {
  const findings: Finding[] = [];
  lines.forEach((line, i) => {
    if (/expect\([^)]*\)\.toBeTruthy\(\)/.test(line)) {
      findings.push({
        file: filePath,
        line: i + 1,
        rule: 'prefer-web-first-assertion',
        severity: 'info',
        message: 'Prefer specific web-first assertions (toBeVisible, toHaveText) over toBeTruthy.',
      });
    }
  });
  return findings;
};

export const assertionRules: Rule[] = [noBareTruthy];