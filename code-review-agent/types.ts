export type Severity = 'error' | 'warning' | 'info';

export interface Finding {
  file: string;
  line: number;
  rule: string;
  severity: Severity;
  message: string;
  source?: 'rule' | 'ai'; // NEW: distinguish in reports
}

export interface RuleContext {
  filePath: string;
  lines: string[];
}

export type Rule = (ctx: RuleContext) => Finding[];