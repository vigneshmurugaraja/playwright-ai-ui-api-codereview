import { Finding, Rule } from '../types';

const noRawXPath: Rule = ({ filePath, lines }) => {
  const findings: Finding[] = [];
  lines.forEach((line, i) => {
    if (/\.(locator|click|fill)\s*\(\s*['"`]\/\//.test(line) || /xpath=/.test(line)) {
      findings.push({
        file: filePath,
        line: i + 1,
        rule: 'no-raw-xpath',
        severity: 'warning',
        message: 'Prefer getByTestId/getByRole over raw XPath selectors.',
      });
    }
  });
  return findings;
};

export const locatorRules: Rule[] = [noRawXPath];