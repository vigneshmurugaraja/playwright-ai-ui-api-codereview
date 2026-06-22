import { Finding, Rule } from '../types';

const noHardWait: Rule = ({ filePath, lines }) => {
  const findings: Finding[] = [];
  lines.forEach((line, i) => {
    if (/waitForTimeout\s*\(/.test(line)) {
      findings.push({
        file: filePath,
        line: i + 1,
        rule: 'no-hard-wait',
        severity: 'error',
        message: 'Avoid waitForTimeout. Use web-first assertions or auto-waiting locators.',
      });
    }
  });
  return findings;
};

export const waitRules: Rule[] = [noHardWait];